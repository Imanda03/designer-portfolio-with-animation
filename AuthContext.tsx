export const AuthProvider = ({children}: any) => <>{children}</>;
export const useAuth = () => ({ isAuthenticated: false, login: async () => false, logout: async () => {}, isLoading: false });