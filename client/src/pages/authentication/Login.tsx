import { Link, useNavigate } from "react-router";
import PageContainer from "../../components/PageContainer";
import AuthContainer from "./components/AuthContainer";
import FormPaneContainer from "./components/FormPaneContainer";
import InputField from "./components/InputField";
import PrimaryButton from "./components/PrimaryButton";
import WelcomePane from "./components/WelcomePane";
import { toast } from "react-toastify";
import config from "../../config";
import { useState } from "react";
import { isValid } from "../../utils/validator";
import { useAuth } from "../../context/Auth";

export default function Login({

}) {
    const setUser = useAuth()?.setUser
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })

    const [isLoading, setIsLoading] = useState(false)

    async function handleLogin() {
        if (!isValid(formData.email) || !isValid(formData.password)) {
            toast.error('Input fields must not be empty');
            return;
        }

        setIsLoading(true)
        try {
            const response = await fetch(`${config.SERVER_URL}/auth/login`, {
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
            const token = data.token
            localStorage.setItem('token', token)
            setUser?.(data.user)
            navigate('/')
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
                welcomePane={<WelcomePane text="Login to continue access" />}
                formPane={
                    <FormPaneContainer title="Login">
                        <InputField label="Email" placeholder="john@wick.continental" value={formData.email}
                            onChange={
                                (e) => setFormData((prev) => (
                                    { ...prev, email: e.target?.value }
                                ))
                            }
                            onEnter={handleLogin}
                        />
                        <InputField type="password" placeholder="****" label="Password" value={formData.password}
                            onChange={
                                (e) => setFormData((prev) => (
                                    { ...prev, password: e.target?.value }
                                ))
                            }
                            onEnter={handleLogin}
                        />

                        <PrimaryButton label={'Login'} onClick={handleLogin} isLoading={isLoading} />

                        <p className="text-center text-secondaryText">
                            or create a new account <Link to={'/signup'} className="underline underline-offset-2 cursor-pointer hover:text-primaryText transition">Sign up</Link>
                        </p>

                    </FormPaneContainer>
                }
            />

        </PageContainer>
    )
} 