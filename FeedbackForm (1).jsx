     import React, { useState } from 'react';
     import './FeedbackForm.css'; // Importer le CSS pour le style

     const FeedbackForm = () => {
         const [formData, setFormData] = useState({
             name: '',
             email: '',
             feedback: ''
           });
           const handleChange = (event) => {
             const { name, value } = event.target;
             setFormData({
               ...formData,
               [name]: value
             });
           };
           const handleSubmit = (event) => {
             event.preventDefault();
             const confirmationMessage = `
               Nom: ${formData.name}
               Email: ${formData.email}
               Commentaire: ${formData.feedback}
             `;
             const isConfirmed = window.confirm(`Veuillez confirmer vos détails:\n\n${confirmationMessage}`);
             if (isConfirmed) {
               console.log('Soumission des commentaires :', formData);
               setFormData({
                 name: '',
                 email: '',
                 feedback: ''
               });
               alert('Merci pour vos précieux commentaires !');
             }
           };
       return (
         <>
         <nav>
         Dites-nous ce que vous en pensez
         </nav>
         <form onSubmit={handleSubmit} className="feedback-form">
             <h2>Nous aimerions avoir de vos nouvelles !</h2>
             <p>Veuillez partager vos commentaires avec nous.</p>
             <input
               type="text"
               name="name"
               placeholder="Votre Nom"
               value={formData.name}
               onChange={handleChange}
             />
             <input
               type="email"
               name="email"
               placeholder="Votre Email"
               value={formData.email}
               onChange={handleChange}
             />
             <textarea
               name="feedback"
               placeholder="Vos Commentaires"
               value={formData.feedback}
               onChange={handleChange}
             ></textarea>
             <button type="submit">Soumettre les commentaires</button>
           </form>
         </>
       );
     };

     export default FeedbackForm;