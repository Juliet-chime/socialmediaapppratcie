import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  profileViewWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  imgBlock: {
    // borderWidth: 1,
  },
  imgWrapper: {
    width: 120,
    height: 120,
    borderWidth: 1,
    borderColor: 'purple',
    borderRadius: 100,
    padding: 2,
  },
  imgstyle: {
    width: '100%',
    height: '100%',
    borderRadius: '100',
  },
  nameStyle: {
    color: '#022150',
    fontWeight: 600,
    fontSize: 20,
    fontFamily: 'Inter',
  },
  profileStatWrapper:{
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginHorizontal:20,
    paddingHorizontal:20,
    paddingVertical:30,
    borderBottomWidth:1,
    borderBottomColor:'#dadfe1'
  },
   profileStatBorder:{
    height:30,
    width:1,
    backgroundColor:'#dadfe1'
  },
  profileTabWrapper:{
 flex: 1,
  },
   container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 20,
    paddingVertical: 26,
    paddingHorizontal: 30,
  },
  heading: {
    fontSize: 32,
  }
});
