import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#022150',
    fontFamily: 'Inter',
  },
  iconWrapper: {
    padding: 14,
    backgroundColor: '#F9FAFB',
    borderRadius: 100,
    position: 'relative',
  },
  iconStyle: {
    color: '#898DAE',
  },
  notificationWrapper: {
    width: 12,
    height: 12,
    backgroundColor: '#F35BAC',
    position: 'absolute',
    right: 10,
    top: 12,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationText: {
    fontSize: 8,
    color: '#fff',
    fontWeight: 600,
    fontFamily:'Inter'
  },
});
