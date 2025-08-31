import { createStackNavigator } from '@react-navigation/stack'
import HomeScreen from '../screens/HomeScreen';
import SkillScreen from '../screens/SkillScreen';

const { Screen, Navigator } = createStackNavigator();

export function StackRoutes() {
    return (
        <Navigator>
            <Screen 
                name='home' 
                component={HomeScreen} 
                options={{
                    title: 'Tela Inicial',
                    headerShown: false
                }}
            />
            <Screen 
                name='skill' 
                component={SkillScreen} 
                options={{
                    title: 'Skills',
                    headerShown: false
                }}
            />
        </Navigator>
    );
}

