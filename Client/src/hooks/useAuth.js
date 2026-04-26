import { useDispatch, useSelector } from 'react-redux';
import { 
    addRegister, 
    userLogin, 
    userVerify, 
    userLogout, 
    forgetPassword, 
    resetPassword, 
    userCheck 
} from '../Redux/slice/auth.slice';

export const useAuth = () => {
    const dispatch = useDispatch();
    const { isLoading, auth, error } = useSelector((state) => state.auth);

    const login = async (data) => {
        return await dispatch(userLogin(data));
    };

    const register = async (data) => {
        return await dispatch(addRegister(data));
    };

    const verifyOtp = async (data) => {
        return await dispatch(userVerify(data));
    };

    const logout = async (id) => {
        return await dispatch(userLogout(id));
    };

    const checkAuth = async () => {
        return await dispatch(userCheck());
    };

    const forgotPass = async (data) => {
        return await dispatch(forgetPassword(data));
    };

    const resetPass = async (data) => {
        return await dispatch(resetPassword(data));
    };

    return {
        login,
        register,
        verifyOtp,
        logout,
        checkAuth,
        forgotPass,
        resetPass,
        isLoading,
        user: auth,
        error
    };
};
