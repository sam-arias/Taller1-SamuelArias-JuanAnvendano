import React, { useState, useEffect } from 'react';
import { ScrollView, View, Text, Alert } from 'react-native';
import { Card, TextInput, Button } from 'react-native-paper';

const CreateTask = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pendiente');
  const [formValid, setFormValid] = useState(false);

  useEffect(() => {
    setFormValid(title.trim() !== '' && description.trim() !== '' && status.trim() !== '');
  }, [title, description, status]);

  const handleSave = () => {
    if (!formValid) {
      Alert.alert('Error', 'Los campos con * son obligatorios');
      return;
    }

    const task = { title, description, status };
    navigation.navigate('ListTasks', { task });
  };

  return (
    <ScrollView>
      <View>
        <Card>
          <Card.Content>
            <Text>Crear Tarea</Text>
            <TextInput label="Título *" value={title} onChangeText={setTitle} mode="outlined" />
            <TextInput label="Descripción *" value={description} onChangeText={setDescription} mode="outlined" />
            <TextInput label="Estado *" value={status} onChangeText={setStatus} mode="outlined" />
            <Button onPress={handleSave} disabled={!formValid} mode="contained" style={{ marginTop: 10 }}>
              Guardar Tarea
            </Button>
            <Text style={{ marginTop: 10 }}>* Campos obligatorios</Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

export default CreateTask;
