import axios from "axios";


export async function getAllPostsApi() {
    
    try {
        const {data} = await axios.get('https://linked-posts.routemisr.com/posts',{
        headers:{
            token: localStorage.getItem('token')
        },

        
        params:{
            limit:15,
            sort:'-createdAt' 
        }
    })
        
   return data;
} catch (err) {
        
    }
}

export async function getSinglePostApi(postId) {
    
    try {
        const {data} = await axios.get('https://linked-posts.routemisr.com/posts/' + postId,{
        headers:{
            token: localStorage.getItem('token')
        },
    })
        
   return data;
} catch (err) {
        
    }
}


export async function createPostApi(formData) {
    
    try {
        const {data} = await axios.post('https://linked-posts.routemisr.com/posts', formData,
            {
        headers:{
            token: localStorage.getItem('token')
        },

    })
        
   return data;
} catch (err) {
        
    }
}