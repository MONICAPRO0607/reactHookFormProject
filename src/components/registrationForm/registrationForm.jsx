import React from 'react';
import { useForm } from 'react-hook-form';
import './registrationForm.css';

const InputField = ({ label, type, name, register, error, watchValue }) => (
    <div className="form-group">
        <label htmlFor={name} className={error ? 'error-label' : ''}>
            {label} {error && <span className="error-message">({error.message})</span>}
        </label>
        <input 
            id={name}
            type={type} 
            className={`form-input ${error ? 'input-error' : ''}`}
            {...register(name)} 
        />

        {watchValue && type !== 'password' && <small className="feedback-text">Valor actual: {watchValue}</small>}
    </div>
);

const RegistrationForm = () => {
    const { 
        register, 
        handleSubmit, 
        formState: { errors, isDirty, isValid },
        watch 
    } = useForm({
        mode: "onTouched" 
    });


    const watchedUsername = watch('username');

    const onSubmit = (data) => {
        console.log("Registro Exitoso:", data);
        alert("¡Registro Exitoso! Revisa la consola para ver los datos.");
    };

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;

    return (
        <div className="form-container">
            <h2 className="form-title">👋 Crear Cuenta</h2>
            <p className="form-subtitle">¡Únete a nuestra comunidad!</p>

            <form onSubmit={handleSubmit(onSubmit)}>

                <InputField
                    label="Nombre de Usuario"
                    type="text"
                    name="username"
                    register={() => register("username", {
                        required: "El nombre de usuario es obligatorio"
                    })}
                    error={errors.username}
                    watchValue={watchedUsername}
                />


                <InputField
                    label="Correo Electrónico"
                    type="email"
                    name="email"
                    register={() => register("email", {
                        required: "El correo es obligatorio",
                        pattern: {
                            value: emailRegex,
                            message: "Introduce un correo válido (ej. usuario@dominio.com)"
                        }
                    })}
                    error={errors.email}
                />


                <InputField
                    label="Contraseña"
                    type="password"
                    name="password"
                    register={() => register("password", {
                        required: "La contraseña es obligatoria",
                        pattern: {
                            value: passwordRegex,
                            message: "Mínimo 8 caracteres, incluyendo mayúscula, minúscula y número."
                        }
                    })}
                    error={errors.password}
                />
                

                <button 
                    type="submit" 
                    className={`submit-button ${(!isDirty || !isValid) ? 'disabled-button' : ''}`}
                    disabled={!isDirty || !isValid}
                >
                    Registrarme
                </button>

                {isDirty && (
                    <p className="status-message">
                        {isValid 
                            ? "✅ Formulario listo para enviar." 
                            : "⚠️ Por favor, corrige los errores antes de enviar."}
                    </p>
                )}
            </form>
        </div>
    );
};

export default RegistrationForm;