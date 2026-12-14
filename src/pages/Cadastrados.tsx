import React, { useState, useEffect } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, 
  IonButton, IonButtons, IonBackButton, IonText 
} from '@ionic/react';
import { getRegistrations, Registration } from '../data/registrationStorage';
import './Cadastrados.css';

const Cadastrados: React.FC = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);

  useEffect(() => {
    setRegistrations(getRegistrations());
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="dark">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/register" text="Voltar" />
          </IonButtons>
          <IonTitle>Usuários Cadastrados</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="container-cadastrados">
          {registrations.length === 0 ? (
            <IonCard>
              <IonCardContent>
                <IonText color="light">
                  <p>Nenhum cadastro encontrado no LocalStorage.</p>
                </IonText>
                <IonButton expand="block" routerLink="/register" color="primary">
                  Fazer Novo Cadastro
                </IonButton>
              </IonCardContent>
            </IonCard>
          ) : (
            registrations.map((reg, index) => (
              <IonCard key={index}>
                <IonCardHeader>
                  <IonCardTitle color="success">{reg.name}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <p><strong>E-mail:</strong> {reg.email}</p>
                  <p><strong>Telefone:</strong> {reg.phone}</p>
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Cadastrados;
