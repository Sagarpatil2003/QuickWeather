import { useEffect, useState } from "react"
import axios from 'axios'

function useFetch(url) {
   let [data, setData] = useState(null)   
   let [loading, setLoading] = useState(false)
   let [error, setError] = useState(null)

   useEffect(()=>{
     if (!url) return

     let getData = async()=> {
        setLoading(true)
        setError(null)
        try{
          let res = await axios.get(url)
          setData(res.data)
          setLoading(false)
        }catch(error) {
          setError(error.message)
          setLoading(false)
        }
     }

     getData()
   }, [url])

}
export default useFetch