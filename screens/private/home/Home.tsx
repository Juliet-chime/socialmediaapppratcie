import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'
import HeaderTitle from '../../../component/title/HeaderTitle'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { generalStyles } from '../../../component/style'
import UserStoryCard from '../../../component/common/UserStoryCard'
import UserPostCard from '../../../component/common/UserPostCard'
import { user, userpost } from '../../../component/common/type'
import { userPosts, userStories, userStoriesPageSize } from '../../../data/user'
import { routes } from '../../../routes'
import { useNavigation, NavigationProp } from '@react-navigation/native'
import SafeareaViewLayout from '../../../component/common/SafeareaViewLayout'

const Home = ({ }) => {
  const navigation = useNavigation<NavigationProp<any>>()

  const [userStoryFetchCurrentPage, setUserStoryCurrentPage] = useState(1)
  const [userStoryRenderedData, setUserStoryRenderedData] = useState<user[]>([])
  const [isLoadingUserStory, setIsLoadingUserStory] = useState(false)


  const [userPostsCurrentPage, setUserPostsCurrentPage] = useState(1);
  const [userPostsRenderedData, setUserPostsRenderedData] = useState<userpost[]>([]);
  const [isLoadingUserPosts, setIsLoadingUserPosts] = useState(false);

  const pagination = (database: user[], currentpage: number, pageSize: number = userStoriesPageSize) => {
    const startIndex = (currentpage - 1) * pageSize
    const endIndex = startIndex + pageSize
    if (startIndex >= database.length) {
      return []
    }
    return database.slice(startIndex, endIndex)
  }
  useEffect(() => {
    setIsLoadingUserStory(true)
    const getInitialData = pagination(userStories, userStoryFetchCurrentPage)
    setUserStoryRenderedData(getInitialData)
    setIsLoadingUserStory(false)

    setIsLoadingUserPosts(true)
    const getInitialUserPost = pagination(userPosts, userPostsCurrentPage)
    setUserPostsRenderedData(getInitialUserPost)
    setIsLoadingUserPosts(false)
  }, [])
  return (
    <SafeareaViewLayout>
      <HeaderTitle title={'Let’s Explore '} Icon={faEnvelope} onPress={() => navigation.navigate(routes.Profile)} />
      <View style={generalStyles.viewWrapper}>
        <View style={generalStyles.userPostWrapper}>
          <FlatList
            onEndReachedThreshold={0.5}
            onEndReached={() => {
              if (isLoadingUserPosts) return
              setIsLoadingUserPosts(true)
              const contentToAppend = pagination(userPosts, userPostsCurrentPage + 1)
              if (contentToAppend?.length) {
                setUserPostsCurrentPage(userPostsCurrentPage + 1)
                setUserPostsRenderedData(prev => ([...prev, ...contentToAppend]))
              }
              setIsLoadingUserPosts(false)
            }}
            ListHeaderComponent={<>
              <View style={generalStyles.postStoryContainer}>
                <FlatList data={userStoryRenderedData}
                  onEndReachedThreshold={0.5}
                  onEndReached={() => {
                    console.log('reacheedd')
                    if (isLoadingUserStory) return
                    setIsLoadingUserStory(true)
                    const contentToAppend = pagination(userStories, userStoryFetchCurrentPage + 1)
                    if (contentToAppend?.length) {
                      setUserStoryCurrentPage(userStoryFetchCurrentPage + 1)
                      setUserStoryRenderedData(prev => ([...prev, ...contentToAppend]))
                    }
                    setIsLoadingUserStory(false)
                  }}
                  renderItem={({ item }) => {
                    return <UserStoryCard item={item} />
                  }}
                  horizontal={true}
                  scrollEnabled={true}
                  keyExtractor={(item, index) => (item.id ?? index).toString()}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
            </>}
            keyExtractor={(item, index) => (item.id ?? index).toString()}
            scrollEnabled={true}
            showsVerticalScrollIndicator={false}
            data={userPostsRenderedData}
            renderItem={({ item }) => {
              return <UserPostCard item={item} />
            }}
          />
        </View>
      </View>
    </SafeareaViewLayout>
  )
}

export default Home