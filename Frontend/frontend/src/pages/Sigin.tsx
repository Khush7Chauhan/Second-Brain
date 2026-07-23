import { useRef } from "react";
import { Button } from "../Components/Button";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";

export const Signin = () => {
    const UsernameRef = useRef<HTMLInputElement> (null);
    const PasswordRef = useRef<HTMLInputElement> (null);
    const navigate = useNavigate();

    async function OnSubmit() {
        const username = UsernameRef.current?.value;
        const password = PasswordRef.current?.value;
        const response = await axios.post(`${BACKEND_URL}` + '/api/v1/auth/login'  ,  {
            username : username,
            password : password
        });
        const jwt = response.data.token;
        if(jwt){
            localStorage.setItem("token" , jwt);
            alert("You have logged in");
            navigate("/dashboard")
        }else{
            alert("Something Went Wrong!");
        }
    }
    return (
        <div className="w-screen h-screen bg-gray-400 flex items-center justify-center">
            <div className="p-4 bg-gray-200 rounded-xl">
                <div className="text-sm">Username & password must be 5-12 characters</div>
                <div className="mt-3 p-2 border text-xl rounded-3xl" >
                    <input ref={UsernameRef} placeholder="Username...." className="w-full box-border outline-none" />
                </div>

                <div className="mt-3 p-2 border text-xl rounded-3xl" >
                    <input ref={PasswordRef} placeholder="Password...." className="w-full box-border outline-none"/>
                </div>
                
                <div className="text-red-500 text-xs">
                    
                </div>

                <div className="p-1 flex justify-center">
                    <Button variant="primary" text="Login" onClick={OnSubmit} size="lg" />
                </div>
            </div>
        </div>
    );
}