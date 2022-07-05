import { useTranslation } from "react-i18next";

const useObjectTranslation = () =>{
    const { t } = useTranslation();
    let language:any;

    function translate(objOrText:any) {
        language = localStorage.getItem("i18nextLng")

        if (typeof (objOrText) === 'object') {
            let obj = { ...objOrText };
            objOrText= obj[language];
        }
        else {
            objOrText = t(objOrText);
        }
        return objOrText;
    }

    return { translateObject:translate };
}

export default useObjectTranslation