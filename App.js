import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';

import ListTasks from './src/Screens/ListTasks';
import CreateTask from './src/Screens/CreateTask';
import EditTask from './src/Screens/EditTask';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="CreateTask">
          <Stack.Screen
            name="CreateTask"
            component={CreateTask}
            options={{ title: 'Crear Tarea' }}
          />
          <Stack.Screen
            name="ListTasks"
            component={ListTasks}
            options={{ title: 'Listar Tareas' }}
          />
          <Stack.Screen
            name="EditTask"
            component={EditTask}
            options={{ title: 'Editar Tarea' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

export default App;
