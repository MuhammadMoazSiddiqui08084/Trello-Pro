import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, FlatList, Share } from 'react-native';
import { ref, push, onValue } from 'firebase/database';
import { database, auth } from '../firebase';
import { styles, colors } from '../styles';

export default function PortfolioScreen({ navigation }) {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const currentUserId = auth.currentUser.uid;

  useEffect(() => {
    const projectsRef = ref(database, 'projects');
    const unsubscribe = onValue(projectsRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        setProjects([]);
        return;
      }
      
      const accessibleProjects = Object.keys(data)
        .map(id => ({ id, ...data[id] }))
        .filter(proj => proj.owner === currentUserId || (proj.members && proj.members[currentUserId]));
      
      setProjects(accessibleProjects);
    });
    return () => unsubscribe();
  }, []);

  const handleCreateProject = () => {
    if (!name.trim()) return;
    const projectsRef = ref(database, 'projects');
    push(projectsRef, {
      title: name.trim(),
      owner: currentUserId,
      members: { [currentUserId]: 'Admin' }
    });
    setName('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        
        {/* Operator Profile Diagnostics Card */}
        <View style={[styles.card, { borderColor: colors.accentIndigo }]}>
          <Text style={[styles.label, { color: colors.accentIndigo, marginBottom: 4 }]}>Your Sharing Access Token Key</Text>
          <Text style={{ color: colors.textPrimary, fontSize: 11, fontWeight: '700', marginBottom: 8 }} numberOfLines={1}>{currentUserId}</Text>
          <TouchableOpacity style={[styles.buttonPrimary, { backgroundColor: colors.accentIndigo, paddingVertical: 8 }]} onPress={() => Share.share({ message: currentUserId })}>
            <Text style={[styles.buttonText, { color: colors.textPrimary, fontSize: 13 }]}>Export UID to Team</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.header}>Shared Architecture Boards</Text>
        <Text style={styles.subtitle}>Select an active build environment node.</Text>

        <View style={[styles.card, { marginBottom: 20 }]}>
          <TextInput style={styles.input} placeholder="Project Environment Matrix Name" placeholderTextColor={colors.textSecondary} value={name} onChangeText={setName} />
          <TouchableOpacity style={styles.buttonPrimary} onPress={handleCreateProject}>
            <Text style={styles.buttonText}>Instantiate Secure Board</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={projects}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const userRole = item.owner === currentUserId ? 'Owner/Admin' : (item.members ? item.members[currentUserId] : 'Viewer');
            return (
              <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Kanban', { projectId: item.id, projectTitle: item.title, role: userRole === 'Owner/Admin' ? 'Admin' : userRole })}>
                <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: '600' }}>{item.title}</Text>
                <View style={[styles.badge, { backgroundColor: userRole === 'Admin' || userRole === 'Owner/Admin' ? '#2A1F3D' : userRole === 'Editor' ? '#1B2E2B' : '#24334D', marginTop: 8 }]}>
                  <Text style={[styles.badgeText, { color: userRole === 'Admin' || userRole === 'Owner/Admin' ? colors.accentAmber : userRole === 'Editor' ? colors.accentTeal : colors.textSecondary }]}>
                    🛡️ {userRole}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}