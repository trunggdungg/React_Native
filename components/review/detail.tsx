import { View, Text, Button } from 'react-native';

const DetailPage = (props: any) => {
    const { navigation, route } = props;
    // Nhận dữ liệu được truyền từ Home
    const { course } = route.params;
    return (
      <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: '700', marginBottom: 12 }}>
        Chi tiết khóa học
      </Text>

      <Text style={{ fontSize: 18, fontWeight: '600' }}>{course.title}</Text>
      <Text style={{ marginTop: 6 }}>ID: {course.id}</Text>
      <Text style={{ marginTop: 6 }}>Rating: {course.rating}</Text>

      <View style={{ marginTop: 16 }}>
        <Button title="Quay lại" onPress={() => navigation.goBack()} />
      </View>
    </View>
    );
}

export default DetailPage;