import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { ref, onValue, update, push } from 'firebase/database';
import { database, auth } from '../firebase';
import { styles, colors } from '../styles';

export default function TaskDetailScreen({ route, navigation }) {
  const { projectId, task, role } = route.params;
  const [currentTaskState, setCurrentTaskState] = useState(task);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [assigneeUid, setAssigneeUid] = useState('');
  const [assigneeEmail, setAssigneeEmail] = useState('');

  const currentUserEmail = auth.currentUser.email;
  const isReadOnly = role === 'Viewer';

  useEffect(() => {
    // Listen for live task mutations (like stage jumps from other users)
    const taskDetailsRef = ref(database, `projects/${projectId}/tasks/${task.id}`);
    const unsubscribeTask = onValue(taskDetailsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setCurrentTaskState({ id: task.id, ...data });
      }
    });

    // Handle real-time conversation threading
    const commentsRef = ref(database, `projects/${projectId}/tasks/${task.id}/comments`);
    const unsubscribeComments = onValue(commentsRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setComments([]);
        return;
      }
      const structured = Object.keys(data).map(id => ({ id, ...data[id] })).reverse();
      setComments(structured);
    });

    return () => {
      unsubscribeTask();
      unsubscribeComments();
    };
  }, [projectId, task.id]);

  const handleStageTransition = (targetStage) => {
    if (isReadOnly) return;
    const taskUpdateRef = ref(database, `projects/${projectId}/tasks/${task.id}`);
    update(taskUpdateRef, { stage: targetStage })
      .then(() => Alert.alert("State Matrix Updated", `Element pushed to ${targetStage}`))
      .catch((err) => Alert.alert("Execution Blown", err.message));
  };

  const handlePostComment = () => {
    if (!newComment.trim() || isReadOnly) return;
    const commentsRef = ref(database, `projects/${projectId}/tasks/${task.id}/comments`);
    push(commentsRef, {
      text: newComment.trim(),
      sender: currentUserEmail,
      timestamp: Date.now()
    });
    setNewComment('');
  };

  const handleAssignTask = () => {
    if (!assigneeUid.trim() || !assigneeEmail.trim() || role !== 'Admin') return;
    const taskUpdateRef = ref(database, `projects/${projectId}/tasks/${task.id}`);
    update(taskUpdateRef, {
      assignedTo: assigneeUid.trim(),
      assignedToEmail: assigneeEmail.trim()
    });
    Alert.alert('System Message', 'Task delegation parameters locked.');
    setAssigneeUid('');
    setAssigneeEmail('');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <View style={styles.innerContainer}>
          
          <Text style={styles.header}>{currentTaskState.title}</Text>
          <Text style={[styles.subtitle, { marginBottom: 16 }]}>
            Current Owner: <Text style={{ color: colors.accentTeal }}>{currentTaskState.assignedToEmail || 'Unassigned'}</Text>
          </Text>

          {/* TRANSITION ROUTING BUTTONS */}
          {!isReadOnly && (
            <View style={{ marginBottom: 20 }}>
              <Text style={[styles.label, { marginBottom: 8, color: colors.accentAmber }]}>Shift Board Pipeline State</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                {['Backlog', 'In Progress', 'Done'].map((stage) => {
                  const isActive = currentTaskState.stage === stage;
                  return (
                    <TouchableOpacity
                      key={stage}
                      style={[
                        styles.statusButton,
                        {
                          backgroundColor: isActive ? (stage === 'Done' ? colors.success : stage === 'In Progress' ? colors.accentAmber : colors.textSecondary) : colors.cardDark,
                          borderColor: isActive ? 'transparent' : colors.border
                        }
                      ]}
                      onPress={() => handleStageTransition(stage)}
                    >
                      <Text style={{ color: isActive ? colors.bgDark : colors.textPrimary, fontSize: 12, fontWeight: '700' }}>
                        {stage}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {/* ADMIN MANAGEMENT CORE */}
          {role === 'Admin' && (
            <View style={[styles.card, { padding: 12, borderColor: colors.border }]}>
              <Text style={[styles.label, { marginBottom: 6 }]}>Delegate Core Assignment</Text>
              <TextInput style={[styles.input, { padding: 8, marginBottom: 8 }]} placeholder="Collaborator User UID" placeholderTextColor={colors.textSecondary} value={assigneeUid} onChangeText={setAssigneeUid} />
              <TextInput style={[styles.input, { padding: 8, marginBottom: 8 }]} placeholder="Collaborator User Email" placeholderTextColor={colors.textSecondary} value={assigneeEmail} onChangeText={setAssigneeEmail} />
              <TouchableOpacity style={[styles.buttonPrimary, { paddingVertical: 10 }]} onPress={handleAssignTask}>
                <Text style={styles.buttonText}>Commit Assignment Change</Text>
              </TouchableOpacity>
            </View>
          )}

          <Text style={[styles.label, { marginTop: 12, marginBottom: 8, color: colors.accentIndigo }]}>Discussion Thread Stream</Text>

          {!isReadOnly && (
            <View style={{ flexDirection: 'row', marginBottom: 16 }}>
              <TextInput style={[styles.input, { flex: 1, marginBottom: 0, marginRight: 8 }]} placeholder="Append item technical update..." placeholderTextColor={colors.textSecondary} value={newComment} onChangeText={setNewComment} />
              <TouchableOpacity style={[styles.buttonPrimary, { paddingHorizontal: 16 }]} onPress={handlePostComment}>
                <Text style={styles.buttonText}>Send</Text>
              </TouchableOpacity>
            </View>
          )}

          <FlatList
            data={comments}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={[styles.card, { backgroundColor: colors.bgDark, padding: 10, borderColor: colors.border, marginBottom: 8 }]}>
                <Text style={{ color: colors.accentIndigo, fontSize: 11, fontWeight: '600', marginBottom: 4 }}>{item.sender}</Text>
                <Text style={{ color: colors.textPrimary, fontSize: 13 }}>{item.text}</Text>
              </View>
            )}
          />
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}