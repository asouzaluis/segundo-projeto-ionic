import { IonContent, IonPage, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonInput, IonButton } from '@ionic/react';
import './Login.css';

const Login: React.FC = () => {
    return (
        <IonPage>

            <IonContent fullscreen>
                <div className="tela-login">
                    <IonCard color="dark">
                        <IonCardHeader>
                            <IonCardTitle>App 2 - Login</IonCardTitle>
                        </IonCardHeader>

                        <IonCardContent>
                            {/* Adicionando color="dark" nos IonItem */}
                            <IonItem color="dark">
                                <IonInput
                                    label="E-mail"
                                    labelPlacement="floating"
                                    type="email"
                                    placeholder="Insira o e-mail"
                                />
                            </IonItem>

                            <IonItem color="dark">
                                <IonInput
                                    label="Senha"
                                    labelPlacement="floating"
                                    type="password"
                                    placeholder="Insira a senha"
                                />
                            </IonItem>

                            <IonButton fill="clear" size="small" color="light">
                                Esqueci a senha ou e-mail
                            </IonButton>

                            <IonItem color="dark" lines="none">
                                <IonButton expand="full" className="btn-login">
                                    Login
                                </IonButton>
                            </IonItem>

                            <IonItem color="dark" lines="none">
                                <IonButton expand="full" fill="clear" color="light" routerLink="/register">
                                    Cadastre-se
                                </IonButton>
                            </IonItem>
                        </IonCardContent>
                    </IonCard>
                </div>
            </IonContent>
        </IonPage>
    );
};
export default Login;