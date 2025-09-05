import { Link, useNavigate } from "react-router";
import PageContainer from "../../components/PageContainer";
import AuthContainer from "./components/AuthContainer";
import FormPaneContainer from "./components/FormPaneContainer";
import InputField from "./components/InputField";
import PrimaryButton from "./components/PrimaryButton";
import WelcomePane from "./components/WelcomePane";
import { toast } from "react-toastify";
import { useState } from "react";
import config from "../../config";
import type { AvatarType } from "../../types";
import { isValid } from "../../utils/validator";


function Avatar({
    srcObject,
    alt,
    isActive = false,
    onClick
}: AvatarType) {
    return (
        <button type="button" onClick={onClick} className={`w-16 h-16 overflow-hidden transition cursor-pointer active:scale-95 ${isActive ? 'scale-120' : 'scale-100'}`}>
            <img src={srcObject} alt={alt} />
        </button>
    )
}

export default function Signup({

}) {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        avatar: '1',
        fullname: '',
        email: '',
        password: '',
        confirmPassword: '',
    })

    const [isLoading, setIsLoading] = useState(false)

    async function handleSignup() {
        if (!isValid(formData.avatar) || !isValid(formData.fullname) || !isValid(formData.email) || !isValid(formData.password) || !isValid(formData.confirmPassword)) {
            toast.error('Input fields must not be empty');
            return;
        }

        if(formData.password !== formData.confirmPassword) {
            toast.error('Passwords must match');
            return;
        }

        try {
            setIsLoading(true)
            const response = await fetch(`${config.SERVER_URL}/auth/signup`, {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            if (!response.ok) {
                toast.error(`Server error`)
                return
            }
            const data = await response.json()

            if (data.error) {
                toast.error(data.message)
                return
            }
            toast.info(data.message)
            console.log(data)
            navigate('/login')
        }
        catch (e: any) {
            toast.error(e.message)
            return
        }
        finally {
            setIsLoading(false)
        }
    }

    return (
        <PageContainer>

            <AuthContainer
                welcomePane={<WelcomePane text="Sign up to get access" />}
                formPane={
                    <FormPaneContainer title="Sign Up">

                        <div className="gap-4 flex flex-wrap mb-2">
                            {
                                Array(8).fill(null).map((_, index) => {
                                    const i = index + 1
                                    return (
                                        <Avatar key={i} srcObject={`/avatars/${i}.png`} alt={`${i}`}
                                            isActive={formData.avatar === `${i}`}
                                            onClick={
                                                () => setFormData((prev) => (
                                                    { ...prev, avatar: `${i}` }
                                                ))
                                            }
                                        />
                                    )
                                })
                            }
                        </div>

                        <InputField label="Fullname" placeholder="John Doe" value={formData.fullname}
                            onChange={
                                (e) => setFormData((prev) => (
                                    { ...prev, fullname: e.target?.value }
                                ))
                            } />
                        <InputField label="Email" type="email" placeholder="john@doe.com" value={formData.email}
                            onChange={
                                (e) => setFormData((prev) => (
                                    { ...prev, email: e.target?.value }
                                ))
                            }
                        />
                        <InputField type="password" placeholder="****" label="Password" value={formData.password}
                            onChange={
                                (e) => setFormData((prev) => (
                                    { ...prev, password: e.target?.value }
                                ))
                            }
                        />
                        <InputField type="password" placeholder="****" label="Confirm Password" value={formData.confirmPassword}
                            onChange={
                                (e) => setFormData((prev) => (
                                    { ...prev, confirmPassword: e.target?.value }
                                ))
                            }
                        />

                        <PrimaryButton label={'Sign Up'} onClick={handleSignup} isLoading={isLoading} />

                        <p className="text-center text-secondaryText">
                            or already have an account <Link to={'/login'} className="underline underline-offset-2 cursor-pointer hover:text-primaryText transition">Login</Link>
                        </p>
                    </FormPaneContainer>
                }
            />


        </PageContainer>
    )
} 