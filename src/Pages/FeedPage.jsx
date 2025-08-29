import React, { useContext, useEffect, useState } from 'react'
import { CounterContext } from '../Context/CounterContext'
import PostCard from '../Components/PostCard'
import { getAllPostsApi } from '../Services/postService'
import LoadingScreen from '../Components/LoadingScreen'
import CreatePost from '../Components/Card/CreatePost'

export default function FeedPage() {

  const [posts, setPosts] = useState([])

  async function getAllPosts() {
    const response = await getAllPostsApi();
    setPosts(response.posts)
  }

  useEffect(()=>{
    getAllPosts()
    
  },[])

  useContext(CounterContext)
  return <>
 <div className="w-2xl mx-auto">
  <CreatePost callback={getAllPosts}/>


 {posts.length==0 ?  <LoadingScreen/>:
  posts.map((post)=>  <PostCard key={post.id} post={post} commentLimit={1} callback={getAllPosts} /> )}

</div>

  </>
}
