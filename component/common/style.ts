import { StyleSheet } from 'react-native';

export const commonStyles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginRight: 15,
  },
  imageWrapper: {
    borderWidth: 1,
    borderColor: 'red',
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  username: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: 500,
    color: '#022150',
  },
  userPostContainer: {
    gap: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EFF2F6',
    paddingBottom: 20,
    marginBottom: 20,
  },
  userPostDetailsWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  userPostnameStyle: {
    fontSize: 16,
    fontWeight: 600,
    fontFamily: 'Inter',
    color: '#000',
    marginBottom: 5,
  },
  userLocationStyle: {
    fontSize: 12,
    fontWeight: 400,
    fontFamily: 'Inter',
    color: '#79869F',
  },
  userpostImgWrapper: {
    height: 220,
  },
  userpostImg: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  userPostActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },
  postActionInfoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  postActionInfoText: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: 'medium',
    color: '#79869F',
  },
  profileStatContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileCountStyle: {
    fontWeight: 600,
    fontSize: 20,
    fontFamily: 'Inter',
    color: '#022150',
  },
  profileTitleStyle: {
    fontWeight: 400,
    fontSize: 16,
    fontFamily: 'Inter',
    color: '#79869F',
  },
  tabLabelActiveText: {
    color: '#022150',
    fontWeight: 600,
  },
  tabLabelInactiveText: {
    color: '#79869F',
    fontWeight: 400,
  },
  tabLabelStyle: {
    fontSize: 16,
    fontFamily: 'Inter',
  },
  tabContentImageWrapper:{
    width:157,
    height:106
  },
  imgStyle:{
    width:'100%',
    height:'100%'
  }
});
