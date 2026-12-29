export const initialState = {
    formData: {
        username: '',
        password: ''
    },
    error: '',
    loading: false,
    success:false,
}

export const loginReducer = (state, action) => {
    switch (action.type) {
        case 'UPDATE_FIELD':
            return {
                ...state,
                error: '',
                success: false,
                formData: {
                    ...state.formData,
                    [action.field]: action.value
                }
            }
        case 'SUBMIT_START':
            return {
                ...state,
                loading: true,
                error: '',
                success: false
            }
        case 'SUBMIT_SUCCESS':
            return {
                ...initialState,
                loading: false,
                success: true,
            }
        case 'SUBMIT_ERROR':
            return {
                ...state,
                loading: false,
                success: false,
                error: action.error
            }
        default: return state;
    }
}