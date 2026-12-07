export const displayedServices = (services, home = false) => home ? services.slice(-6) : services;
export const serviceNumber = (index) => String(index + 1).padStart(2, "0");
