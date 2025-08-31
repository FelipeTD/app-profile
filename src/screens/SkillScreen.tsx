import { StyleSheet, View, Text, Button, Image } from 'react-native';
import pastel from '../../assets/pastel.png';

export default function SkillScreen() {
    const skills = [
        { name: 'HTML', stars: 5 },
        { name: 'CSS', stars: 4 },
        { name: 'React Native', stars: 3 },
        { name: 'Java', stars: 5 },
    ];

    return (
        <View style={styles.container}>

            <Image 
                source={pastel}
                style={styles.imageView}
            />

            {skills.map((skill, idx) => (
                <View key={skill.name} style={styles.skillRow}>
                    <Text style={styles.skillText}>
                        {skill.name} {' '}
                        <Text style={styles.stars}>
                            {'★'.repeat(skill.stars)}
                        </Text>
                    </Text>
                </View>
            ))}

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
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  skillText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  stars: {
    color: '#FFD700',
    fontSize: 18,
  },
});