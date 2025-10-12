import type React from "react";

export default interface InputGroupInterface {
    label : string,
    type : string,
    placeholder: string,
    name: string,
    value: string,
    error? :string
    onChange: React.ChangeEventHandler<HTMLInputElement>;
}