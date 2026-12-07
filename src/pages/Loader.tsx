import { IonContent, IonPage, IonSpinner } from '@ionic/react';
import './Loader.css';

const Loader: React.FC = () => { 
    return (
        <IonPage>
            <IonContent fullscreen>
                 <div className="centro-loader">
                      <IonSpinner name="bubbles" color="primary" />
                 </div>
            </IonContent>
        </IonPage>
     ); 
};
    
    export default Loader;