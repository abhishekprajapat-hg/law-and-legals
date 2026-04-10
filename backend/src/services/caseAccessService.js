export const canAccessCase = (user, legalCase) => {
  if (!user || !legalCase) {
    return false;
  }

  if (user.role === "admin") {
    return true;
  }

  if (user.role === "client") {
    return legalCase.clientId?.toString() === user.id;
  }

  if (user.role === "advocate") {
    return legalCase.advocateId?.toString() === user.id;
  }

  return false;
};

export const buildCaseFilter = (user, extraFilters = {}) => {
  if (user.role === "client") {
    return {
      clientId: user.id,
      ...extraFilters
    };
  }

  if (user.role === "advocate") {
    return {
      advocateId: user.id,
      ...extraFilters
    };
  }

  return extraFilters;
};
