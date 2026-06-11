import { Search } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

const SearchBar = ({ search, onChangeText }: any) => {
    return (
        <View style={styles.container}>
            {/* <Ionicons name="search" size={22} color="#888" /> */}
            <Search
                color="red"
                size={48}
                strokeWidth={2} // Optional: default is 2
            />
            <TextInput
                placeholder="Search..."
                placeholderTextColor="#999"
                style={styles.input}
                value={search}
                onChangeText={onChangeText}
            />
        </View>
    );
};

export default SearchBar;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        marginHorizontal: 16,
        marginVertical: 10,
        paddingHorizontal: 15,
        height: 50,
        borderRadius: 12,

        // Android Shadow
        elevation: 3,

        // iOS Shadow
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },

    input: {
        flex: 1,
        marginLeft: 10,
        fontSize: 16,
        color: '#333',
    },
});