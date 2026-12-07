import { useRouter } from 'expo-router';
import{ useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function RegistrationScreen() {
    const router = useRouter();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [birthYear, setBirthYear] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    
    const handleReview = () => {
        if (!username || !email || !phoneNumber || !birthYear || !password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match.');
            return;
        }
        const currentYear = new Date().getFullYear();
        const parsedYear = parseInt(birthYear, 10);
        if (isNaN(parsedYear) || parsedYear < 1900 || parsedYear > currentYear) {
            Alert.alert('Error', 'Please enter a valid birth year.');
            return;
        }
        const age = currentYear - parsedYear;
        router.push({
            pathname: '/review',
            params:{
                username,
                email,
                phoneNumber,
                age:age.toString()
            },
        });     
    };
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Create Your Account</Text>
            <TextInput
                style={styles.input}
                placeholder="Username"
                value={username}
                onChangeText={setUsername}
            />
            <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Phone Number"
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
            />
            <TextInput
                style={styles.input}
                placeholder="Year of Birth (e.g., 2002)"
                maxLength={4}
                keyboardType="numeric"
                value={birthYear}
                onChangeText={setBirthYear}/>
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
            />
            <View style={styles.button}>
            <Button title="Review Details" onPress={handleReview} color='white'/>
            </View>
        </View>
 );
}
const styles = StyleSheet.create({
    container: {flex:1,padding:20,justifyContent:'center'},
    title: {fontSize:24,fontWeight:'bold',marginBottom:20, textAlign:'center'},
    input: {borderWidth:1,borderColor:'#ccc',borderRadius:8,padding:12,marginBottom:15},
    button: {marginTop:10,backgroundColor:'#47aaec',padding:5,borderRadius:12,alignItems:'center'},
});