import React from "react";
import styles from "./Boton.module.css";
import PropTypes from "prop-types";


const Boton = ({ label, backgroundColor }) => {
    return (
        <button className={styles.button} style={{backgroundColor}}>
            {label}
        </button>
    );
}

Boton.propTypes = {
    label: PropTypes.string.isRequired,
    backgroundColor: PropTypes.string
}

Boton.defaultProps = {
    label: "Boton",
    backgroundColor: "#2b2b2b"
}

export default Boton;