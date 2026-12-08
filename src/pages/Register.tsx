import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonInput, IonButton, IonButtons, IonBackButton } from '@ionic/react';
import './Register.css';

const Register: React.FC = () => { 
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
              {/* Campo Nome */}
              <IonItem>
                <IonInput 
                  label="Nome Completo" 
                  labelPlacement="floating" 
                  type="text" 
                  placeholder="Insira seu nome" 
                />
              </IonItem>

              {/* Campo E-mail */}
              <IonItem>
                <IonInput 
                  label="E-mail" 
                  labelPlacement="floating" 
                  type="email" 
                  placeholder="Insira seu e-mail" 
                />
              </IonItem>

              {/* Campo Telefone */}
              <IonItem>
                <IonInput 
                  label="Telefone" 
                  labelPlacement="floating" 
                  type="tel" 
                  placeholder="(00) 00000-0000" 
                />
              </IonItem>

              {/* Campo Senha */}
              <IonItem>
                <IonInput 
                  label="Senha" 
                  labelPlacement="floating" 
                  type="password" 
                  placeholder="Insira a senha" 
                />
              </IonItem>

              {/* Campo Confirme sua Senha */}
              <IonItem>
                <IonInput 
                  label="Confirme sua Senha" 
                  labelPlacement="floating" 
                  type="password" 
                  placeholder="Confirme a senha" 
                />
              </IonItem>

              {/* Botão de Confirmação */}
              <IonItem lines="none">
                <IonButton expand="full" color="success">
                  Confirmar Cadastro
                </IonButton>
              </IonItem>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
      ); 
    }; 
    
    export default Register;