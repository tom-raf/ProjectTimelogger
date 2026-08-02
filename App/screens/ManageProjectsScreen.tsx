import { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';



/*later I might want to track date as well */
type Project = {
  id: string;
  name: string;
  code: string;
}

export default function ManageProjectsScreen() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');

  const addProject = () => {
    if (!name.trim() || !code.trim())
      return;

    const newProject: Project = {
      id: Date.now().toString(),
      name,
      code,
    };

    setProjects([...projects, newProject]);
    setName('');
    setCode('');
  }


  return (
    <View>
      <TextInput
        placeholder="Project Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        placeholder="Project Code"
        value={code}
        onChangeText={setCode}
      />
      <Button title="Add Project" onPress={addProject} />
      <FlatList
        data={projects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          <Text> {item.name} {item.code} </Text>
        }

      />

    </View>
  )



}