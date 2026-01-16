import {roleArray, userRole} from "@/service/rbac/roles";
import {User} from "@/service/db/db.collections";
import {Session} from "next-auth";

export const getRoleNameById = (id: string) => {
    const index = Math.max(Number(id) - 1, 0);
    return roleArray[index] ?? null
}

export const getRoleIdByName = (name: userRole) => {
    const index = roleArray.indexOf(name);
    return index ? index + 1 : null
};

export const isAdmin = (role: string) => {
    return  role === userRole.ADMIN;
}

export const isSuperAdmin = (role: string) => {
    return role === userRole.SUPER_ADMIN;
}

export const getUserId = async (session: Session) => {
    if (!session) return null;
    const user =await User.findOne({email: session?.user?.email});
    if (!user) return null;
    return user?._id;
}

export const handleStateChange = (key: string, value: any, state: any, setState: (d: any) => void) => {
    // setState({ ...state, [key]: value});
    setState((prevState: any) => ({...prevState, [key]: value}))
};

export const alphabets = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'];

export const showToasttt = (ref: any, status: boolean, message: string) => {
    const summary = status ? 'success' : 'error';
    ref.current.show({severity: status ? 'success' : 'error', summary, detail: message});
}