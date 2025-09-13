import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { Card, TextInput, Button } from 'react-native-paper';

const ListTasks = ({ route, navigation }) => {
  const { task } = route.params || {};

  if (!task) {
    return (
      <View style={{ padding: 20 }}>
        <Text>No hay tareas para mostrar.</Text>
        <Button mode="contained" onPress={() => navigation.navigate('CreateTask')} style={{ marginTop: 10 }}>
          Crear una tarea
        </Button>
      </View>
    );
  }

  const handleEdit = () => {
    navigation.navigate('EditTask', { task });
  };

  return (
    <ScrollView>
      <View>
        <Card>
          <Card.Content>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>Lista de Tareas</Text>
            <TextInput label="Título" value={task.title} editable={false} mode="outlined" />
            <TextInput label="Descripción" value={task.description} editable={false} mode="outlined" />
            <TextInput label="Estado" value={task.status} editable={false} mode="outlined" />
            <Button onPress={handleEdit} mode="contained" style={{ marginTop: 10 }}>
              Editar Tarea
            </Button>
            <Button onPress={() => navigation.goBack()} mode="outlined" style={{ marginTop: 10 }}>
              Volver
            </Button>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

export default ListTasks;
