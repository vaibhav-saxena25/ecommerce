import { Label } from "../ui/label";
import { Input } from "../ui/input";
import React from "react";

const types = {
  input: "text",
  select: "select",
  textarea: "textarea",
}
const CommonForm = ({ formControls }) => {
   console.log(types);
  function renderInputsByCommonType(control) {
    let element = null;
    switch (control.componentType) {
      case "input":
        element = (
          <Input
            id={control.name}
            name={control.name}
            type={control.type}
            placeholder={control.placeholder}
            //   required={control.required}
          />
        );
        break;

      case "select":
        element = (
          <Select
            id={control.name}
            name={control.name}
            placeholder={control.placeholder}
            required={control.required}
          />
        );
        break;
      case "textarea":
        element = (
          <Textarea
            id={control.name}
            name={control.name}
            placeholder={control.placeholder}
            required={control.required}
          />
        );
        break;
      default:
        element = (
          <Input
            id={control.name}
            name={control.name}
            type={control.type}
            placeholder={control.placeholder}
            //   required={control.required}
          />
        );
        break;
    }
    return element;
  }
  return (
    <form>
      <div className="flex flex-col gap-3">
        {formControls.map((control) => (
          <div key={control.name} className="grid w-full gap-1.5">
            <Label className="mb-1">{control.label}</Label>
            {renderInputsByCommonType(control)}
          </div>
        ))}
      </div>
    </form>
  );
};

export default CommonForm;
