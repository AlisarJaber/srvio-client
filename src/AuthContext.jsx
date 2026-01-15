import { useContext, createContext, useState, useEffect } from "react";
import axios from "axios";
import './myCss2.css'
import './myCss.css'

export const AuthContext = createContext({}) 

const AuthProvider = (props) => {
    const [user, setUser] = useState()
    const [loading, setLoading] = useState(true)

    const fetchMe = async () => {
        setLoading(true)
        try {
            const result = await axios.get("http://localhost:8000/api/users/me", { withCredentials: true })
            setUser(result.data)
        } catch (error) {
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMe()
    }, [])

    const logout = async () => {
        try {
            await axios.post("http://localhost:8000/api/users/logout", {}, { withCredentials: true })
        } catch (err) {
            console.error("Error logging out:", err)
        } finally {
            setUser(null)
        }
    }

    return(
        <AuthContext.Provider value={{ user, setUser, loading, logout, fetchMe }}>
            {props.children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
export const useAuth = () => useContext(AuthContext)

