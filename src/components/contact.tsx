import { useState, FormEvent, ChangeEvent } from "react";
import emailjs from "@emailjs/browser";
import React from "react";
import type { ContactData } from "../types";
import { ScrollAnimation } from "./ScrollAnimation";

interface ContactProps {
  data?: ContactData;
}

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormStatus {
  type: "success" | "error" | null;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
};

export const Contact: React.FC<ContactProps> = ({ data }) => {
  const [{ name, email, message }, setState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<FormStatus>({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState((prevState) => ({ ...prevState, [name]: value }));
    // Effacer les messages d'erreur quand l'utilisateur tape
    if (status.type) {
      setStatus({ type: null, message: "" });
    }
  };
  
  const clearState = () => setState({ ...initialState });
  
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });
    
    // Vérifier que les variables d'environnement sont configurées
    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
    
    if (!serviceId || !templateId || !publicKey || 
        serviceId === "YOUR_SERVICE_ID" || 
        templateId === "YOUR_TEMPLATE_ID" || 
        publicKey === "YOUR_PUBLIC_KEY") {
      setStatus({
        type: "error",
        message: "Configuration EmailJS manquante. Veuillez créer le fichier .env avec vos identifiants EmailJS et redémarrer le serveur."
      });
      setIsSubmitting(false);
      return;
    }
    
    try {
      const result = await emailjs.sendForm(
        serviceId,
        templateId,
        e.currentTarget,
        publicKey
      );
      
      if (result.text === "OK") {
        setStatus({
          type: "success",
          message: "Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais."
        });
        clearState();
        // Faire défiler vers le message de succès
        setTimeout(() => {
          const formElement = document.getElementById("contact-form");
          if (formElement) {
            formElement.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 100);
      }
    } catch (error: unknown) {
      // Afficher un message d'erreur plus détaillé
      let errorMessage = "Une erreur s'est produite lors de l'envoi du message. ";
      
      if (error && typeof error === 'object' && 'text' in error) {
        const emailjsError = error as { text: string };
        
        if (emailjsError.text.includes("Invalid template ID") || emailjsError.text.includes("template")) {
          errorMessage += "Template ID invalide. Vérifiez votre Template ID dans EmailJS > Email Templates.";
        } else if (emailjsError.text.includes("Invalid service ID") || emailjsError.text.includes("service")) {
          errorMessage += "Service ID invalide. Vérifiez votre Service ID dans EmailJS > Email Services.";
        } else if (emailjsError.text.includes("Public Key") || emailjsError.text.includes("public key")) {
          errorMessage += "Clé publique invalide. Allez sur https://dashboard.emailjs.com/admin/account et copiez votre Public Key dans la section 'API Keys'. Assurez-vous qu'il n'y a pas d'espaces avant ou après la clé.";
        } else {
          errorMessage += `Erreur: ${emailjsError.text}`;
        }
      } else {
        errorMessage += "Vérifiez votre connexion internet et réessayez.";
      }
      
      setStatus({
        type: "error",
        message: errorMessage
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div>
      <div id="contact">
        <div className="container">
          <ScrollAnimation animationType="fadeInUp" delay={0.1}>
            <div className="section-title text-center">
              <h2>Nous contacter</h2>
            </div>
          </ScrollAnimation>
          <div className="contact-section-wrapper">
            <div className="row contact-content">
              <ScrollAnimation animationType="fadeInLeft" delay={0.2} className="col-md-6 contact-description">
                <h2>Nous sommes impatients de vous entendre</h2>
                <p>
                  Chez Proxy Market Group, nous croyons en l'importance d'une communication directe et transparente avec nos partenaires, clients et futurs franchisés.
                </p>
                <p>
                  Que vous souhaitiez en savoir plus sur nos kiosques de proximité, notre modèle de franchise, ou simplement nous faire part de vos questions et suggestions, notre équipe est là pour vous accompagner.
                </p>
                <p>
                  N'hésitez pas à nous contacter. Nous vous répondrons dans les plus brefs délais.
                </p>
              </ScrollAnimation>
              
              <ScrollAnimation animationType="fadeInRight" delay={0.3} className="col-md-6 contact-form-wrapper">
                <div className="contact-form-container">
                  <form id="contact-form" name="sentMessage" onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                      <label htmlFor="name">Nom complet</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="form-control"
                        placeholder="Nom complet"
                        required
                        value={name}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Adresse email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-control"
                        placeholder="Adresse email"
                        required
                        value={email}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="message">Votre message</label>
                      <textarea
                        name="message"
                        id="message"
                        className="form-control"
                        rows={5}
                        placeholder="Votre message"
                        required
                        value={message}
                        onChange={handleChange}
                      ></textarea>
                    </div>
                    {status.type && (
                      <div className={`form-message form-message-${status.type}`}>
                        <i className={`fa ${status.type === "success" ? "fa-check-circle" : "fa-exclamation-circle"}`}></i>
                        <span>{status.message}</span>
                      </div>
                    )}
                    <div className="form-submit-wrapper">
                      <button 
                        type="submit" 
                        className="btn btn-custom"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <i className="fa fa-spinner fa-spin" style={{ marginRight: "8px" }}></i>
                            Envoi en cours...
                          </>
                        ) : (
                          "Envoyer le message"
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </div>
      </div>
      <div id="footer">
        <div className="container">
          <div className="row footer-content">
            <div className="col-md-3 col-sm-12 footer-logo-column">
              <img 
                src="/img/logo/Logo-Proxy-Market-Group.png" 
                alt="Proxy Market Group" 
                className="footer-logo"
              />
            </div>
            <div className="col-md-2 col-sm-6 footer-column">
              <h4>Adresse</h4>
              <div className="footer-info-item">
                <i className="fa fa-map-marker"></i>
                <span>Abidjan, Djorobité 1, Rue Univers des Rois<br />Abidjan, Côte d'Ivoire</span>
              </div>
            </div>
            <div className="col-md-2 col-sm-6 footer-column">
              <h4>Contact</h4>
              <div className="footer-info-item">
                <i className="fa fa-phone"></i>
                <a href="tel:+2250585440808">+225 05 85 44 08 08</a>
              </div>
              <div className="footer-info-item">
                <i className="fa fa-envelope-o"></i>
                <a href="mailto:proxymarketgroup@gmail.com">proxymarketgroup@gmail.com</a>
              </div>
            </div>
            <div className="col-md-3 col-sm-6 footer-column">
              <h4 className="footer-title-no-break">Compte Google Playstore</h4>
              <div className="footer-info-item">
                <i className="fa fa-google"></i>
                <span>Market@2025</span>
              </div>
            </div>
            <div className="col-md-2 col-sm-6 footer-column">
              <h4>Suivez-nous</h4>
              <div className="footer-social">
                <a href="https://web.facebook.com/profile.php?id=61573686054483&sk=about" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <i className="fa fa-facebook"></i>
                </a>
                <a href="https://www.instagram.com/nouraaye_officiel?igsh=bnZoMDMxZm80dWNz" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <i className="fa fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12 footer-copyright">
              <p>
                &copy; {new Date().getFullYear()} Proxy Market Group. Tous droits réservés.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
