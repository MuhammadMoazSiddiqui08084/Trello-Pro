import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { ref, push, onValue, update } from 'firebase/database';
import { database } from '../firebase';
import { styles, colors } from '../styles';

export default function KanbanScreen({ route, navigation }) {
  const { projectId, projectTitle, role } = route.params;
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState('');
  const [inviteUid, setInviteUid] = useState('');
  const [selectedRole, setSelectedRole] = useState('Editor');

  const isReadOnly = role === 'Viewer';
  const isAdmin = role === 'Admin';

  useEffect(() => {
    const tasksRef = ref(database, `projects/${projectId}/tasks`);
    const unsubscribe = onValue(tasksRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setTasks([]);
        return;
      }
      const structured = Object.keys(data).map(id => ({ id, ...data[id] }));
      setTasks(structured);
    });
    return () => unsubscribe();
  }, [projectId]);

  const handleAddTask = () => {
    if (!taskName.trim() || isReadOnly) return;
    const tasksRef = ref(database, `projects/${projectId}/tasks`);
    push(tasksRef, {
      title: taskName.trim(),
      stage: 'Backlog',
      assignedToEmail: 'Unassigned'
    });
    setTaskName('');
  };

  const handleAddMember = () => {
    if (!inviteUid.trim() || !isAdmin) return;
    const memberRef = ref(database, `projects/${projectId}/members`);
    update(memberRef, { [inviteUid.trim()]: selectedRole });
    alert(`Clearance Granted: User added as [${selectedRole}]`);
    setInviteUid('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        
        {/* Admin Section: Team Role Configuration Controls */}
        {isAdmin && (
          <View style={[styles.card, { borderColor: colors.accentIndigo, padding: 12 }]}>
            <Text style={[styles.label, { color: colors.accentIndigo, marginBottom: 6 }]}>Link External Team Collaborator</Text>
            <TextInput style={[styles.input, { padding: 8 }]} placeholder="Paste Destination User UID Token Key" placeholderTextColor={colors.textSecondary} value={inviteUid} onChangeText={setInviteUid} />
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
              {['Admin', 'Editor', 'Viewer'].map((r) => (
                <TouchableOpacity key={r} style={{ padding: 8, borderRadius: 6, backgroundColor: selectedRole === r ? colors.accentIndigo : colors.bgDark, borderWidth: 1, borderColor: colors.border, flex: 1, marginHorizontal: 2, alignItems: 'center' }} onPress={() => setSelectedRole(r)}>
                  <Text style={{ color: colors.textPrimary, fontSize: 12, fontWeight: '600' }}>{r}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={[styles.buttonPrimary, { backgroundColor: colors.accentIndigo, paddingVertical: 10 }]} onPress={handleAddMember}>
              <Text style={[styles.buttonText, { color: colors.textPrimary }]}>Authorize Access Clearances</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 }}>
          <Text style={styles.header}>{projectTitle}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Status: <Text style={{ color: colors.accentTeal }}>{role}</Text></Text>
        </View>

        {!isReadOnly && (
          <View style={{ flexDirection: 'row', marginBottom: 16 }}>
            <TextInput style={[styles.input, { flex: 1, marginBottom: 0, marginRight: 8 }]} placeholder="Append workspace element card..." placeholderTextColor={colors.textSecondary} value={taskName} onChangeText={setTaskName} />
            <TouchableOpacity style={[styles.buttonPrimary, { paddingHorizontal: 16 }]} onPress={handleAddTask}>
              <Text style={styles.buttonText}>Push</Text>
            </TouchableOpacity>
          </View>
        )}

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('TaskDetail', { projectId, task: item, role })}>
              <Text style={{ color: colors.textPrimary, fontSize: 15, fontWeight: '500', marginBottom: 6 }}>{item.title}</Text>
              <Text style={{ color: colors.textSecondary, fontSize: 12, marginBottom: 8 }}>Owner: {item.assignedToEmail}</Text>
              <View style={[styles.badge, { backgroundColor: '#1A2E3B' }]}>
                <Text style={[styles.badgeText, { color: colors.accentTeal }]}>{item.stage}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    </SafeAreaView>
  );
}