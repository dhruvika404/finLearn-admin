import React from "react";
import Select from "react-select";

const StyledSelect = ({
  options = [],
  value,
  onChange,
  placeholder = "Select option",
  isDisabled = false,
  onBlur,
  error,
  paddingLeft = "16px",
  ...props
}) => {
  const selectStyles = {
    control: (baseStyles, state) => ({
      ...baseStyles,
      height: "52px",
      borderRadius: "16px",
      background: "#fff",
      border: "1px solid #BDBDBD",
      fontSize: "16px",
      color: "#323232",
      paddingLeft: paddingLeft,
      paddingRight: "16px",
      outline: "none",
      transition: ".3s ease-in-out",
      "&:hover": {
        border: "1px solid #FE713E",
      },
      ...(state.isFocused && {
        border: "1px solid #FE713E",
        boxShadow: "none",
      }),
      ...(state.isDisabled && {
        background: "#F5F5F5",
        cursor: "not-allowed",
      }),
    }),
    placeholder: (baseStyles) => ({
      ...baseStyles,
      color: "#BDBDBD",
      fontSize: "16px",
      fontWeight: 400,
    }),
    singleValue: (baseStyles) => ({
      ...baseStyles,
      color: "#323232",
      fontSize: "16px",
      fontWeight: 400,
    }),
    input: (baseStyles) => ({
      ...baseStyles,
      color: "#323232",
      fontSize: "16px",
      fontWeight: 400,
    }),
    menu: (baseStyles) => ({
      ...baseStyles,
      background: "#fff",
      border: "1px solid #BDBDBD",
      borderRadius: "16px",
      marginTop: "4px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    }),
    option: (baseStyles, state) => ({
      ...baseStyles,
      background: state.isFocused ? "rgba(254, 113, 62, 0.1)" : "transparent",
      color: "#323232",
      fontSize: "16px",
      fontWeight: 400,
      padding: "12px 16px",
      cursor: "pointer",
      "&:active": {
        background: "rgba(254, 113, 62, 0.2)",
      },
    }),
    indicatorSeparator: (baseStyles) => ({
      ...baseStyles,
      backgroundColor: "#66666693",
    }),
    dropdownIndicator: (baseStyles) => ({
      ...baseStyles,
      color: "#323232",
      "&:hover": {
        color: "#FE713E",
      },
    }),
    clearIndicator: (baseStyles) => ({
      ...baseStyles,
      color: "#323232",
      "&:hover": {
        color: "#FE713E",
      },
    }),
    menuPortal: (baseStyles) => ({
      ...baseStyles,
      zIndex: 9999,
    }),
  };

  return (
    <div className="styled-select-field">
      <Select
        options={options}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        isDisabled={isDisabled}
        onBlur={onBlur}
        styles={selectStyles}
        menuPortalTarget={typeof document !== "undefined" ? document.body : null}
        {...props}
      />
      {error && <span className="styled-select-error">{error}</span>}
    </div>
  );
};

export default StyledSelect;
