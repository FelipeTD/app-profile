import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { StyleSheet, View, Alert, Button, Image, Linking } from 'react-native';
import pastel from '../../assets/pastel.png';

type HomeScreenProps = {
  navigation: StackNavigationProp<RootStackParamList, 'home'>;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {

    function goToDestination(destination: string, link: string) {
        if (link.startsWith('https')) {
            Linking.openURL(link);
        } else {
            Alert.alert('Meu ' + destination + ' é: ' + link);
        }
    }

    function navToSkill() {
        navigation.navigate('skill');
    }

    return (
        <View style={styles.container}>
            <Image 
                source={pastel}
                style={styles.imageView}
            />

            <View style={styles.buttonsContainer}>
                <View style={styles.buttonWrapper}>
                    <Button 
                        title='Linkedin'
                        onPress={() => goToDestination('Linkedin', 'https://www.linkedin.com/in/filipe-tortora-6b6a57119/')}
                    />
                </View>
                <View style={styles.buttonWrapper}>
                    <Button 
                        title='GitHub'
                        onPress={() => goToDestination('Github', 'https://github.com/FelipeTD')}
                    />
                </View>
                <View style={styles.buttonWrapper}>
                    <Button 
                        title='Gmail'
                        onPress={() => goToDestination('Gmail', 'fedispato@gmail.com')}
                    />
                </View>
                <View style={styles.buttonWrapper}>
                    <Button 
                        title='Skills'
                        onPress={navToSkill}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageView: {
    marginTop: 150,
    marginBottom: 150,
    height: 210,
    width: 210,
    borderRadius: 105,
  },
  buttonsContainer: {
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  buttonWrapper: {
    width: '100%',
    marginBottom: 16,
  }
});
