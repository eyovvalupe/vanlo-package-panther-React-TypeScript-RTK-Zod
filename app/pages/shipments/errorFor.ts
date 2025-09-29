import { camelCase } from 'change-case';

const errorFor = (errors, nameRoot, name) => {
  if (name === undefined) {
    /* carry for nameRoot */
    return (name) => errorFor(errors, nameRoot, name);
  }

  if (errors === undefined || errors.length === 0 || !Array.isArray(errors)) {
    return undefined;
  }

  // individual error: {path: ["to_address", "zip"], text: "not a valid ZIP format"}
  let error = errors.find(
    (error) =>
      error.path?.map((v) => camelCase(String(v))).join('/') ===
      [nameRoot, name].map((v) => camelCase(String(v))).join('/')
  )?.text;
  if (error !== undefined) {
    return error;
  }

  /* group error: { path: "parcel", text: "either id or weight must be given" } */
  const groupError = errors.find(
    (error) => error.path?.map((path) => camelCase(String(path))).join('/') === nameRoot
  )?.text;
  if (groupError && groupError.includes(name) && groupError.includes('must be given')) {
    return "can't be blank";
  }

  // Shipment error:
  // "Shipment": [
  //   "from_address city can't be blank; street1 can't be blank; zip can't be blank; state can't be blank.",
  //   "parcels[0] weight must be greater than 0"
  //  ]
  errors.forEach((eachErr) => {
    if (!eachErr.Shipment) {
      return;
    }

    const err = eachErr.Shipment.find((error) => camelCase(error).startsWith(nameRoot));
    if (!err) {
      return;
    }

    if (err && err.includes(name) && err.includes("can't be blank")) {
      error = "can't be blank";
      return;
    }

    if (err && err.includes('parcels[0]') && nameRoot === 'parcel' && err.split(' ')[1] === name) {
      error = err.split(' ').splice(2).join(' ');
    }
  });

  return error;
};

export default errorFor;
