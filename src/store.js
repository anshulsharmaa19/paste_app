import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './redux/PasteSlice.js'


export default configureStore({
    reducer: {
        paste: pasteReducer,
    }
})

