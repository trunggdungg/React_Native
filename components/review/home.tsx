import { View, Text, Button, Alert, FlatList, StyleSheet } from 'react-native';
import { Pressable } from 'react-native';

const courses = [
    { id: 'c1', title: 'HTML CSS cơ bản', rating: 4.6 },
    { id: 'c2', title: 'React Native từ đầu', rating: 4.8 },
    { id: 'c3', title: 'Node.js API', rating: 4.4 },
];

const HomePage = (props: any) => {
    const { navigation } = props;
 
    const renderList = (data: any) => {
       
        const item = data.item;

        return (
            <Pressable
                onPress={() => navigation.navigate('Detail', { course: item })}
                style={styles.list_course}
            >
                <Text>{item.title}</Text>
                <Text>Rating: {item.rating}</Text>
            </Pressable>
        );
    };

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', marginBottom: 12 }}>
                Danh sách khóa học
            </Text>

            <FlatList
                data={courses}
                keyExtractor={(item) => item.id}
                renderItem={renderList}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    list_course: {
        padding: 14,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        marginBottom: 10,
    }

});

export default HomePage;