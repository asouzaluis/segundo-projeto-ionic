import React, { useState } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonItem, IonInput, IonButton, IonButtons, IonBackButton, IonText 
} from '@ionic/react';
import { useNavigate } from 'react-router-dom';
import { saveRegistration } from '../data/registrationStorage';
import './Register.css';

const Register: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== passwordConfirmation) {
      setPasswordError('As senhas não coincidem!');
      return;
    }

    setPasswordError('');

    saveRegistration({ name, email, phone });

    navigate('/cadastrados');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/login" text="Voltar" />
          </IonButtons>
          <IonTitle>Cadastro de Usuário</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="tela-register">
          <IonCard>
            <IonCardHeader>
              <IonCardTitle color="light">Criar Conta</IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <form onSubmit={handleSubmit}>
                <IonItem>
                  <IonInput 
                    label="Nome Completo" 
                    labelPlacement="floating" 
                    type="text" 
                    placeholder="Insira seu nome" 
                    required 
                    value={name} 
                    onIonInput={(e) => setName(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="E-mail" 
                    labelPlacement="floating" 
                    type="email" 
                    placeholder="Insira seu e-mail" 
                    required 
                    value={email} 
                    onIonInput={(e) => setEmail(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="Telefone" 
                    labelPlacement="floating" 
                    type="tel" 
                    placeholder="(00) 00000-0000" 
                    required 
                    value={phone} 
                    onIonInput={(e) => setPhone(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="Senha" 
                    labelPlacement="floating" 
                    type="password" 
                    placeholder="Insira a senha" 
                    required 
                    value={password} 
                    onIonInput={(e) => setPassword(e.detail.value ?? '')} 
                  />
                </IonItem>

                <IonItem>
                  <IonInput 
                    label="Confirme sua Senha" 
                    labelPlacement="floating" 
                    type="password" 
                    placeholder="Confirme a senha" 
                    required 
                    value={passwordConfirmation} 
                    onIonInput={(e) => setPasswordConfirmation(e.detail.value ?? '')} 
                  />
                </IonItem>

                {passwordError && (
                  <IonItem lines="none">
                    <IonText color="danger">{passwordError}</IonText>
                  </IonItem>
                )}

                <IonItem lines="none">
                  <IonButton expand="full" color="success" type="submit">
                    Confirmar Cadastro
                  </IonButton>
                </IonItem>
              </form>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
