import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    safearea: {
        flex: 1,
        backgroundColor: '#fff'
    },
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 20,
        textAlign: 'center'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20
    },
    dateContainer: {
        marginVertical: 20
    },
    dateText: {
        textAlign: 'center',
        marginTop: 30,
        fontSize: 20,
        fontWeight: '400',
    },
    dateTime: {
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    err: {
        color: 'red',
        marginVertical: 10
    },
    btn: {
        padding: 10
    }
})