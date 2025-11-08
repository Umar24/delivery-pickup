import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    flex: { flex: 1 },
    scroll: { flexGrow: 1 },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    logo: {
        width: 130,
        height: 80,
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: '600',
        marginBottom: 20,
    },
    error: {
        color: 'red',
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    buttonContainer: {
        width: '100%',
        marginTop: 10,
    },
})