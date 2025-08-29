import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from '@heroui/react'
import userImage from '../assets/unknown-person-icon-Image-from.png'
import PostBody from './Card/PostBody'
import PostFooter from './Card/PostFooter'
import PostHeader from './Card/PostHeader'
import Comment from './Comment'
import { useContext, useState } from 'react'
import { createCommentApi, getPostCommentsApi } from '../Services/commentService'
import { AuthContext } from '../Context/AuthContext'
import DropDownAction from './Card/DropDownAction'

export default function PostCard({post, commentLimit, callback}) {

const [commentContent, setCommentContent] = useState('');
const [loading, setLoading] = useState(false);
const [comments, setComments] = useState(post.comments);

const {userData}= useContext(AuthContext)




async function createComment(e){
  e.preventDefault(); 
  setLoading(true);
  
  const response= await createCommentApi(commentContent,post.id);
if (response.message) {

  setComments(response.comments)
  setCommentContent('');
     //await callback();
     
  
}

  setLoading(false);


  
}

async function getPostComments() {
  const response =  await getPostCommentsApi(post.id);
  setComments(response.comments)
  
}

  return <>

  <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 overflow-hidden">
    <div className="w-full h-16 flex items-center  justify-between ">
      <PostHeader photo={post.user.photo} name={post.user.name} date={post.createdAt}/>
{   userData._id === post.user._id && 
<>
<DropDownAction />


 </> }    </div>
  <PostBody body={post.body} image={post.image}/>
   <PostFooter postId={post.id} commentsNumber={comments.length}/>
   <form onSubmit={createComment} className='flex gap-2 mb-2'>
    <Input value={commentContent} onChange={(e)=>setCommentContent(e.target.value) } variant='bordered' placeholder='Comment ...'/>
    <Button isLoading={loading} type='submit' disabled={commentContent.length<2} color='primary'>
      Add Comment
    </Button>
    
   </form>
{comments.length >0 && 
comments.slice(0,commentLimit).map((comment)=> <Comment callback={getPostComments} postUserId={post.user._id} comment={comment} key={comment._id} />) }
      
  </div>
    
  </>
}
