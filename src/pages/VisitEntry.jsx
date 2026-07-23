import React, { useState, useEffect, useContext, useRef, useCallback, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'
import Header from '../components/layouts/Header';
import SubmitButton from '../components/FormFields/SubmitButton';
import DateTime from '../components/FormFields/DateTime';
import TextField from '../components/FormFields/TextField';
import DropDown from '../components/FormFields/DropDown';
import TextArea from '../components/FormFields/TextArea';
import TimeInput from '../components/FormFields/TimeField';
import Button from '../components/Button/Button';
import { authContext } from '../App';
import { Auth, logout } from '../services/authService';
import { AsyncPaginate } from 'react-select-async-paginate';
import { fetchCustomerCode, fetchContactPerson, checkExactCustomerName, checkExactCustomerPerson } from '../services/infiniteAndSearchService';
import SearchableDropDown from '../components/FormFields/searchableDropDown';
import DateField from '../components/FormFields/DateField';
import Popup from '../pages/Popup'
import { submitVisitEntry, getSingleVEByIdToUpdate, updateVisitEntryById, generateTransactionNumber } from '../services/formService'
import ConfirmationPopup from './ConfirmationPopup';
import { currentDateAndTime } from '../utils/currentDateAndTime'; // current date and time
import { toast } from 'react-toastify';
import TextAndDropdown from '../components/FormFields/TextAndDropdown';
import dayjs from 'dayjs';
import { debounce } from 'lodash';
import { addUserInformationAfterLogin } from "../redux/Slices/userInformationSlice";
import { triggerWhenOnChangeAndOnClick, updateOpen } from "../redux/Slices/staticSearchDropdown";
import { useDispatch, useSelector } from 'react-redux';
import StaticSerachDropDown from '../components/FormFields/StaticSerachDropDown';

export default function VisitEntry(){
	const inputReference = useRef(null);
	const navigate = useNavigate()
	const { state } = useLocation();
	const dispatch = useDispatch();
	const userInformation = useSelector((state)=>state.userInformation)
	
	const [transactionDate, setTransactionDate] = useState(()=>{
		const d = new Date();
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const hrs = String(d.getHours()).padStart(2, '0');
        const min = String(d.getMinutes()).padStart(2, '0');
        // const sec = String(d.getSeconds()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}T${hrs}:${min}`; // format accepted by datetime-local
	});
	const [ newCustomerName, setNewCustomerName ] = useState('')
	const [ newCustomerPerson, setNewCustomerPerson ] = useState('')
	const [ country, setCountry ] = useState('');
	const [ isRead, setRead ] = useState(false);
	const listOfCountry = [
		"Andorran",
		"Utd.Arab Emir.",
		"Afghanistan",
		"Antigua/Barbuda",
		"Anguilla",
		"Albania",
		"Armenia",
		"Angola",
		"Antarctica",
		"Argentina",
		"Samoa, America",
		"Austria",
		"Australia",
		"Aruba",
		"Azerbaijan",
		"Bosnia-Herz.",
		"Barbados",
		"Bangladesh",
		"Belgium",
		"Burkina Faso",
		"Bulgaria",
		"Bahrain",
		"Burundi",
		"Benin",
		"Blue",
		"Bermuda",
		"Brunei Daruss.",
		"Bolivia",
		"Bonaire, Saba",
		"Brazil",
		"Bahamas",
		"Bhutan",
		"Bouvet Islands",
		"Botswana",
		"Belarus",
		"Belize",
		"Canada",
		"Coconut Islands",
		"Dem. Rep. Congo",
		"CAR",
		"Rep.of Congo",
		"Switzerland",
		"Cote d'Ivoire",
		"Cook Islands",
		"Chile",
		"Cameroon",
		"China",
		"Colombia",
		"Costa Rica",
		"Serbia/Monten.",
		"Cuba",
		"Cape Verde",
		"Curaçao",
		"Christmas Islnd",
		"Cyprus",
		"Czech Republic",
		"Germany",
		"Djibouti",
		"Denmark",
		"Dominica",
		"Dominican Rep.",
		"Algeria",
		"Ecuador",
		"Estonia",
		"Egypt",
		"West Sahara",
		"Eritrea",
		"Spain",
		"Ethiopia",
		"European Union",
		"Finland",
		"Fiji",
		"Falkland Islnds",
		"Micronesia",
		"Faroe Islands",
		"France",
		"Gabon",
		"United Kingdom",
		"Grenada",
		"Georgia",
		"French Guayana",
		"Guernsey",
		"Ghana",
		"Gibraltar",
		"Greenland",
		"Gambia",
		"Guinea",
		"Guadeloupe",
		"Equatorial Guin",
		"Greece",
		"S. Sandwich Ins",
		"Guatemala",
		"Guam",
		"Guinea-Bissau",
		"Guyana",
		"Hong Kong",
		"Heard/McDon.Isl",
		"Honduras",
		"Croatia",
		"Haiti",
		"Hungary",
		"Indonesia",
		"Ireland",
		"Israel",
		"Isle of Man",
		"India",
		"Brit.Ind.Oc.Ter",
		"Iraq",
		"Iran",
		"Iceland",
		"Italy",
		"Jersey",
		"Jamaica",
		"Jordan",
		"Japan",
		"Kenya",
		"Kyrgyzstan",
		"Cambodia",
		"Kiribati",
		"Comoros",
		"St Kitts&Nevis",
		"North Korea",
		"South Korea",
		"Kuwait",
		"Cayman Islands",
		"Kazakhstan",
		"Laos",
		"Lebanon",
		"St. Lucia",
		"Liechtenstein",
		"Sri Lanka",
		"Liberia",
		"Lesotho",
		"Lithuania",
		"Luxembourg",
		"Latvia",
		"Libya",
		"Morocco",
		"Monaco",
		"Moldova",
		"Madagascar",
		"Marshall Islnds",
		"Macedonia",
		"Mali",
		"Myanmar",
		"Mongolia",
		"Macau",
		"N.Mariana Islnd",
		"Martinique",
		"Mauretania",
		"Montserrat",
		"Malta",
		"Mauritius",
		"Maldives",
		"Malawi",
		"Mexico",
		"Malaysia",
		"Mozambique",
		"Namibia",
		"New Caledonia",
		"Niger",
		"Norfolk Islands",
		"Nigeria",
		"Nicaragua",
		"Netherlands",
		"Norway",
		"Nepal",
		"Nauru",
		"NATO",
		"Niue",
		"New Zealand",
		"Oman",
		"Orange",
		"Panama",
		"Peru",
		"Frenc.Polynesia",
		"Pap. New Guinea",
		"Philippines",
		"Pakistan",
		"Poland",
		"St.Pier,Miquel.",
		"Pitcairn Islnds",
		"Puerto Rico",
		"Palestine",
		"Portugal",
		"Palau",
		"Paraguay",
		"Qatar",
		"Reunion",
		"Romania",
		"Russian Fed.",
		"Rwanda",
		"Saudi Arabia",
		"Solomon Islands",
		"Seychelles",
		"Sudan",
		"Sweden",
		"Singapore",
		"Saint Helena",
		"Slovenia",
		"Svalbard",
		"Slovakia",
		"Sierra Leone",
		"San Marino",
		"Senegal",
		"Somalia",
		"Suriname",
		"South Sudan",
		"S.Tome,Principe",
		"El Salvador",
		"Sint Maarten",
		"Syria",
		"Swaziland",
		"Turksh Caicosin",
		"Chad",
		"French S.Territ",
		"Togo",
		"Thailand",
		"Tajikistan",
		"Tokelau Islands",
		"East Timor",
		"Turkmenistan",
		"Tunisia",
		"Tonga",
		"East Timor",
		"Turkey",
		"Trinidad,Tobago",
		"Tuvalu",
		"Taiwan",
		"Tanzania",
		"Ukraine",
		"Uganda",
		"Minor Outl.Isl.",
		"United Nations",
		"USA",
		"Uruguay",
		"Uzbekistan",
		"Vatican City",
		"St. Vincent",
		"Venezuela",
		"Brit.Virgin Is.",
		"Amer.Virgin Is.",
		"Vietnam",
		"Vanuatu",
		"Wallis,Futuna",
		"Samoa",
		"Yemen",
		"Mayotte",
		"South Africa",
		"Zambia",
		"Zimbabwe"
	]
	const [ regionCode, setRegionCode ] = useState('');
	const [ displayFieldForRegion, setDisplayFieldForRegion ] = useState(false);
	const listOfRegionCode = [
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		13,
		14,
		15,
		16,
		17,
		18,
		19,
		20,
		21,
		22,
		23,
		24,
		25,
		26,
		27,
		28,
		29,
		30,
		31,
		32,
		33,
		34,
		35,
		36
	]
	const listOfRegionName = [
		"Andra Pradesh",
		"Arunachal Pradesh",
		"Assam",
		"Bihar",
		"Goa",
		"Gujarat",
		"Haryana",
		"Himachal Pradesh",
		"Jammu und Kashmir",
		"Karnataka",
		"Kerala",
		"Madhya Pradesh",
		"Maharashtra",
		"Manipur",
		"Megalaya",
		"Mizoram",
		"Nagaland",
		"Orissa",
		"Punjab",
		"Rajasthan",
		"Sikkim",
		"Tamil Nadu",
		"Tripura",
		"Uttar Pradesh",
		"West Bengal",
		"Andaman und Nico.In.",
		"Chandigarh",
		"Dadra und Nagar Hav.",
		"Daman und Diu",
		"Delhi",
		"Lakshadweep",
		"Pondicherry",
		"Chhaattisgarh",
		"Jharkhand",
		"Uttaranchal",
		"Telangana"
	]
	const [customerName, setCustomerName ] = useState({});
	const listOfCustomerCode = [
		1004764,
		1001330,
		1001087,
		1004645,
		1004539,
		1006390,
		1004500,
		1004434,
		1012732,
		1007448,
		1009369,
		1010040,
		1009273,
		1009266
	]
	const listOfCustomerName = [
		"DONEAR INDUSTRIES LTD (BOMBAY)",
		"DIVYA BIOCHEM",
		"DHANLAXMI DYG.& PTG. PVT.LTD.",
		"BHAIRAV SYNTHETICS PVT.LTD",
		"BANSWARA SYNTEX LIMITED (BOMBAY)",
		"AEROSOL PVT.LTD",
		"AAKASH DYG",
		"SHRADDHA ENTERPRISES",
		"SPENTA INTERNATIONAL LTD",
		"KUSUMGER CORPORATES PVT LTD",
		"VENUS TEXTILES",
		"SUN ENTERPRISES",
		"RAJKAMAL PROCESSOR LTD",
		"RACHANA PROCESSOS"
	]
	const [loading, setLoading ] = useState(false);
	const [selected, setSelected] = useState(null);
	const [ customerPerson, setCustomerPerson] = useState("");
	const [ newContact, setNewContact ] = useState("");
	const [ personID, setPersonID ] = useState("");
	const [ customerVisitDate, setCustomerVisitData ] = useState(()=>{
		const d = new Date();
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        // const hrs = String(d.getHours()).padStart(2, '0');
        // const min = String(d.getMinutes()).padStart(2, '0');
        // const sec = String(d.getSeconds()).padStart(2, '0');
        // return `${yyyy}-${mm}-${dd}T${hrs}:${min}`; // format accepted by datetime-local
        return `${yyyy}-${mm}-${dd}`; // format accepted by datetime-local
	});
	const [ CurrentDate, setCurrentDate ] = useState(()=>{
		const d = new Date();
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const hrs = String(d.getHours()).padStart(2, '0');
        const min = String(d.getMinutes()).padStart(2, '0');
        // const sec = String(d.getSeconds()).padStart(2, '0');
        // return `${yyyy}-${mm}-${dd}T${hrs}:${min}`; // format accepted by datetime-local
		return d
	});
	// const [ CurrentDate, setCurrentDate ] = useState(()=>{
	// 	const d = new Date();
    //     const yyyy = d.getFullYear();
    //     const mm = String(d.getMonth() + 1).padStart(2, '0');
    //     const dd = String(d.getDate()).padStart(2, '0');
    //     const hrs = String(d.getHours()).padStart(2, '0');
    //     const min = String(d.getMinutes()).padStart(2, '0');
    //     // const sec = String(d.getSeconds()).padStart(2, '0');
    //     return `${yyyy}-${mm}-${dd}T${hrs}:${min}`; // format accepted by datetime-local
	// });
	const [ visitType, setVisitType ] = useState();
	const typeCD = [
		'Z001',
		'Z002'
	]
	const typeDescription = [
		'Physical',
		'Telephone'
	]
	const [ visitPurposeShort, setVisitPurposeShort ] = useState();
	const code = [
		'Z01',
		'Z02',
		'Z03',
		'Z04',
		'Z05',
		'Z06',
		'Z07',
		'Z08',
		'Z09',
		'Z10',
		'Z11',
		'Z12'
	]
	const purposeDescription = [
		'Introductory Visit',
		'Solicit New Business',
		'Repeat Ord Flw-up',
		'Bulk or Lab Trial',
		'Trial cond flw-up',
		'Payment schd discn',
		'Sampling',
		'Quality compl resln',
		'Packing issue resln',
		'Dealer review mtg',
		'Technical discn',
		'Test entry'
	]
	const [ visitPurposeInDetail, setVisitPurposeInDetail ] = useState("");
	const [ visitOutcomeShort, setVisitOutcomeShort ] = useState();
	const codeForOutcomeShort = [
		'Z01',
		'Z02',
		'Z03',
		'Z04',
		'Z05',
		'Z06',
		'Z07',
		'Z08',
		'Z09'
	]
	const outcomeDescription = [
		'New Business',
		'Repeat Orders',
		'Further visit',
		'New actions init.',
		'Further trials',
		'Payment recvd',
		'Quality Issue',
		'Packing Issue',
		'Test entry'
	]
	const [ visitOutcomeInDetail, setVisitOutcomeInDetail ] = useState("");
	const [ visitContactType, setVisitContactType ] = useState();
	const codeForVisitContactType = [
		'Z01',
		'Z02',
		'Z03',
		'Z04',
	]
	const description = [
		'Marketing',
		'Payment',
		'Trials',
		'H.O. visit'

	]
	const [ startTime, setStartTime ] = useState(dayjs())
	// const [ startTime, setStartTime ] = useState(()=>{
		// 	const now = new Date();
		// 	const hh = String(now.getHours()).padStart(2, "0");
		// 	const mm = String(now.getMinutes()).padStart(2, "0");
		// 	return `${hh}:${mm}`;
		// })
	const [ endTime, setEndTime ] = useState(dayjs())
	// const [ endTime, setEndTime ] = useState(()=>{
	// 	const now = new Date();
	// 	const hh = String(now.getHours()).padStart(2, "0");
	// 	const mm = String(now.getMinutes()).padStart(2, "0");
	// 	return `${hh}:${mm}`;
	// })
	const [ disabled, setDisable ] = useState(false);
	const { userInfo, setUserInfo, isThereNewCustomer, setNewCustomer } = useContext(authContext);
	const [ valueForButton, setValueForButton ] = useState("Save");
	const [ isUpdate, setIsUpdate ] = useState(false);
	const [ edit, setEdit ] = useState("Edit");
	const [ cancel, setCancel ] = useState("Cancel");
	const [ openPopupForNewCustomer, setOpenPopupForNewCustomer ] = useState(false); // To display pop-up
	const [ openPopupForCancelInVisitEntry, setOpenPopupForCancelInVisitEntry ] = useState(false); // To display pop-up
	const [ openPopupForExit, setOpenPopupForExit ] = useState(false); // To display pop-up
	const [ contentForPopup, setContentForPopup] = useState("")
	const [ openConfirmationDetailForVE, setOpenConfirmationDetailForVE ] = useState(false);
	const [visitEntryAllDetails, setVisitEntryAllDetails] = useState();
	const [ transactionNumber, setTransactionNumber ] = useState('');
	const [ openPopupForSave, setOpenPopupForSave ] = useState(false);
	const [ error, setError ] = useState({
		errorForCustomerVisitDate: '',
		errForStartTime: "",
		errForEndTime: "",
		errorForVisitType: '',
		errorForVisitContactType: "",
		errorForCustomerName: '',
		errorForCustomerPerson: '',
		errorFornewCustomerName: "",
		ErrorFornewCustomerPerson: "",
		errorForCountry: '',
		errorForRegion: '',
		errorForVisitPurposeShort: '',
		errorForVisitPurposeInDetail: '',
		errorForVisitOutcomeShort: '',
		errorForVisitOutcomeInDetail: '',
	});
	const [ hasProceed, setHasProceed ] = useState(false);
	const [ popupForNewCustomerPerson, setOpenPopupForNewCustomerPerson ] = useState(false); // check whether there is customer person record or not and for popup
	const [ disableForCustomerPerson, setDisableForCustomerPerson ] = useState(true);
	const [ optionsForCustomerPerson, setOptionsForCustomerPerson ] = useState([]);
	const [ textCustomerPerson, setTextCustomerPeron ] = useState("");
	const [ contactPerson, setSelectCustomerPerson ] = useState(null);
	const [ optionsForNewCustomer, setOptionsForNewCustomer ] = useState([]);
	const [ textNewCustomerValue, setTextNewCustomerValue ] = useState("");
	const [ selectNewCustomer, setSelectNewCustomer ] = useState(null);
	// const [ optionsForNewCustomerPerson, setOptionsForNewCustomerPerson ] = useState([]);
	const [ textNewCustomerPerson, setTextNewCustomerPeron ] = useState("");
	const [ selectNewContactPerson, setSelectNewCustomerPerson ] = useState(null);
	const [ isNewCustomerPerson, setIsNewCustomerPerson ] = useState(false);

	// console.log("userInfo:",userInfo);

	useEffect(()=>{
		console.log("startTime useEff:",startTime);
		console.log("endTime useEff:",endTime);
	},[startTime,endTime])
	
	// console.log("userInformation:",userInformation);
	useEffect(()=>{
		console.log("userInfo:",userInfo);
		
		const isAuth = Auth()
		console.log("isAuth:",isAuth)
		isAuth.then(res=>{
			if(!res){
				return navigate('/')
			}
			setNewCustomer(false);
			setIsNewCustomerPerson(false);
			dispatch(addUserInformationAfterLogin({
				employeeCode: res.data?.employeeCode,
                employeeName: res.data?.employeeName,
                // message: res.data?.message,
			}))
			setUserInfo({
				...userInfo,
				employeeCode: res.data?.employeeCode,
                employeeName: res.data?.employeeName,
                message: res.data?.message,
			})
		}).catch(error=>{
			console.log("Auth error:",error);
			return navigate('/')
		})
		console.log("state:",state);
		if(state?.visitEntryData){
			const getVEData = getSingleVEByIdToUpdate(state?.visitEntryData._id)
			getVEData.then(res=>{
				console.log("getVEData:",res);
				console.log("getVEData  rtt:",res.data.data);
				setIsUpdate(true);
				setValueForButton("Update")
				setTransactionNumber(res.data.data.transactionNumber);
				setCustomerVisitData(res.data.data.currentDateAndTime.split("T")[0]);
				setStartTime(res.data.data.visitStartTime);
				setEndTime(res.data.data.visitEndTime);
				setVisitType(res.data.data.visitType);
				setVisitContactType(res.data.data.visitContactType);
				// setCustomerName(res.data.data.customerName);
				setCustomerName({
					label: res.data.data.customerName,
					value: res.data.data.customerName
				});
				setCustomerPerson(res.data.data.contactPerson);
				setNewCustomerName(res.data.data.newCustomerName);
				setNewCustomerPerson(res.data.data.newCustomerPerson);
				setCountry(res.data.data.country);
				setRegionCode(res.data.data.regionId);
				setVisitPurposeShort(res.data.data.visitPurposeShort);
				setVisitPurposeInDetail(res.data.data.visitPurposeInDetail);
				setVisitOutcomeShort(res.data.data.visitOutcomeShort);
				setVisitOutcomeInDetail(res.data.data.visitOutcomeInDetail);
			}).catch(err=>{
				console.log("Error when set data to update:",err);
			})
		}
	},[])

	// function refreshData(){
	// 	const dAndT = currentDateAndTime();
	// 	setCurrentDate(dAndT);
	// 	setCustomerVisitData(dAndT.split('T')[0]);
	// 	setStartTime(dAndT.split('T')[1]);
	// 	setEndTime(dAndT.split('T')[1]);
	// }

	function refreshData(){
		const dAndT = currentDateAndTime();
		const cDateAndT = new Date()
		setCurrentDate(cDateAndT);
		setCustomerVisitData(dAndT.split('T')[0]);
		setStartTime(dayjs());
		setEndTime(dayjs());
	}

	// generate 6000 demo options
  	// const options = Array.from({ length: 6000 }, (_, i) => ({ id: i + 1, label: `Option #${i + 1}` }));

	function validateError(){
		const newErrors = {
			errorForCustomerVisitDate: '',
			errForStartTime: "",
			errForEndTime: "",
			errorForVisitType: '',
			errorForVisitContactType: "",
			errorForCustomerName: '',
			errorForCustomerPerson: '',
			errorFornewCustomerName: "",
			ErrorFornewCustomerPerson: "",
			errorForCountry: '',
			errorForRegion: '',
			errorForVisitPurposeShort: '',
			errorForVisitPurposeInDetail: '',
			errorForVisitOutcomeShort: '',
			errorForVisitOutcomeInDetail: '',
		};
		if(!customerVisitDate){
			newErrors.errorForCustomerVisitDate = 'Please provide the date for customer visit date.'
		}

		// if(!visitContactType){
		// 	setError((pre)=>{
		// 		return {
		// 			...pre,
		// 			errorForVisitContactType: "Please select the value for visit contact type."
		// 		}
		// 	})
		// }else{
		// 	setError((pre)=>{
		// 		return {
		// 			...pre,
		// 			errorForVisitContactType: ""
		// 		}
		// 	})
		// }

		if(!startTime){
			newErrors.errForStartTime = 'Please provide the time for start time.'
		}

		if(!endTime){
			newErrors.errForEndTime = "Please provide the time for end time."
		}

		
		if(!visitType){
			newErrors.errorForVisitType = "Please provide the value for visit type."

		}

		if(!visitContactType){
			newErrors.errorForVisitContactType = "Please provide the value for visit contact type."
		}

		if(isThereNewCustomer){
			if(!textNewCustomerValue && !textNewCustomerPerson){
				newErrors.errorFornewCustomerName = "Please provide the detial for new customer name."
				newErrors.ErrorFornewCustomerPerson = "Please provide the detail for new customer person."
			}else if(!textNewCustomerValue){
				newErrors.errorFornewCustomerName = "Please provide the detial for new customer name."
			}else if(!textNewCustomerPerson){
				newErrors.ErrorFornewCustomerPerson = "Please provide the detail for new customer person."
			}else{
				newErrors.errorFornewCustomerName = ""
				newErrors.ErrorFornewCustomerPerson = ""
			}
		}else if(isNewCustomerPerson){
			if(!customerName?.value && !textNewCustomerPerson){
				newErrors.errorForCustomerName = "Please provide the detial for customer name."
				newErrors.ErrorFornewCustomerPerson = "Please provide the detail for new customer person."
			}else if(!customerName?.value){
				newErrors.errorForCustomerName = "Please provide the detial for customer name."
			}else if(!textNewCustomerPerson){
				newErrors.ErrorFornewCustomerPerson = "Please provide the detail for new customer person."
			}else{
				newErrors.errorForCustomerName = ""
				newErrors.ErrorFornewCustomerPerson = ""
			}
		}else{
			if(!customerName?.value && !(contactPerson?.label || textCustomerPerson)){
				newErrors.errorForCustomerName = "Please provide the detial for customer name."
				newErrors.errorForCustomerPerson = "Please provide the detail for customer person."
			}else if(!customerName?.value){
				newErrors.errorForCustomerName = "Please provide the detial for customer name."
			}else if(!(contactPerson?.label || textCustomerPerson)){
				newErrors.errorForCustomerPerson = "Please provide the detail for customer person."
			}else{
				newErrors.errorForCustomerName = ""
				newErrors.errorForCustomerPerson = ""
			}
		}

		if(!country){
			newErrors.errorForCountry = "Please provide the detail for country."
		}

		if(displayFieldForRegion && !regionCode){
			newErrors.errorForRegion = "Please provide the detail for region."
		}

		if(!visitPurposeShort){
			newErrors.errorForVisitPurposeShort = "Please provide the detail for visit purpose short."
		}

		if(!visitPurposeInDetail){
			newErrors.errorForVisitPurposeInDetail = "Please provide the detail for visit purpose in detail."
		}

		if(!visitOutcomeShort){
			newErrors.errorForVisitOutcomeShort = "Please provide the detail for visit outcome short."
		}else{
			newErrors.errorForVisitOutcomeShort = ""
		}

		if(!visitOutcomeInDetail){
			newErrors.errorForVisitOutcomeInDetail = "Please provide the detail for visit outcome in detail."
		}
		setError(newErrors);
		console.log("newErrors:",newErrors);
		const verifyErr = Object.values(newErrors).some(ele=>{ 
			console.log("ele:",ele?.length)
			return ele.length > 0
		})
		console.log("verifyErr:",verifyErr);
		return verifyErr;
	}

	async function beforeSubmit(e){
		// alert(`Form submitted. TxnNo: ${txnNo} / Date: ${transactionDate}`);
		// if(CurrentDate === ){

		// }

		// const result = generateTransactionNumber();
		// result.then(res=>{
		// 	console.log("TN:",res);
		// 	setTransactionNumber(res.data.transactionNumber);
		// }).catch(err=>{
		// 	console.log("Error when generate TN:",err);
		// })

		e && e.preventDefault();
		const hasError = validateError();
		
		console.log("hasError:",hasError)
		if(hasError){
			return
		}else{
			setOpenPopupForCancelInVisitEntry(false);
			setOpenPopupForNewCustomer(false);
			setOpenPopupForExit(false);
			setOpenPopupForNewCustomerPerson(false);
			setOpenPopupForSave(true);
			setContentForPopup("Are you sure you want to submit the form?");
			// setOpenConfirmationDetailForVE(true);
		}
	}

	function newVisitEntry(){
		setOptionsForCustomerPerson([]);
		setOptionsForNewCustomer([]);
		setTransactionNumber('');
		setDisableForCustomerPerson(true);
		setIsNewCustomerPerson(false);
		setNewCustomer(false);
		// setCurrentDate(currentDateAndTime());
		// setCustomerVisitData(currentDateAndTime().split('T')[0]);
		// setStartTime(currentDateAndTime().split('T')[1]);
		// setEndTime(currentDateAndTime().split('T')[1]);
		// setVisitType('Select a visit type');
		// setVisitContactType('Select a visit contact type');
		setVisitType('');
		setVisitContactType('');
		setNewCustomer(false);
		setDisable(false);
		setCustomerName('Search customer name...')
		// setCustomerPerson('Select a customer person');
		setSelectCustomerPerson(null)
		setTextCustomerPeron("")
		setSelectNewCustomer(null)
		setTextNewCustomerValue("")
		setSelectNewCustomerPerson(null)
		setTextNewCustomerPeron('')
		// setCustomerPerson('')
		setNewCustomerName('');
		setNewCustomerPerson('');
		dispatch(triggerWhenOnChangeAndOnClick({
			isOpen: false,
			search: "",
		}))
		setCountry('');
		// setCountry('Select a country');
		setRegionCode('');
		// setRegionCode('Select a region code');
		setDisplayFieldForRegion(false);
		setVisitPurposeShort('');
		// setVisitPurposeShort('Select a visit purpose short');
		setVisitPurposeInDetail('');
		setVisitOutcomeShort('');
		// setVisitOutcomeShort('Select a visit outcome short');
		setVisitOutcomeInDetail('');
		refreshData();
		inputReference.current?.focus()
		setOpenConfirmationDetailForVE(false);
	}

	async function handleSubmit(){
		console.log("update:",isUpdate);
		if(isUpdate){
			const result = await updateVisitEntryById(state?.visitEntryData._id,visitEntryAllDetails);
			console.log("result update:",result);
			setTransactionNumber('');
			setCurrentDate('');
			setCustomerVisitData('');
			setStartTime('');
			setEndTime('');
			setVisitType('Select a visit type');
			setVisitContactType('Select a visit contact type');
			setNewCustomer(false);
			setDisable(false);
			setCustomerName('Search customer name...')
			setCustomerPerson('Select a customer person');
			setNewCustomerName('');
			setNewCustomerPerson('');
			setCountry('Select a country');
			setRegionCode('Select a region code');
			setVisitPurposeShort('Select a visit purpose short');
			setVisitPurposeInDetail('');
			setVisitOutcomeShort('Select a visit outcome short');
			setVisitOutcomeInDetail('');
			refreshData();
			alert(result.data.messageForClient);
			setOpenConfirmationDetailForVE(false);
			setIsUpdate(false);
			setValueForButton("Save");
		}else{
			console.log("visitEntryAllDetails:",visitEntryAllDetails);
			const result = await submitVisitEntry(visitEntryAllDetails);
			setTransactionNumber('');
			setCurrentDate('');
			setCustomerVisitData('');
			setStartTime('');
			setEndTime('');
			setVisitType('Select a visit type');
			setVisitContactType('Select a visit contact type');
			setNewCustomer(false);
			setDisable(false);
			setCustomerName('Search customer name...')
			setCustomerPerson('Select a customer person');
			setNewCustomerName('');
			setNewCustomerPerson('');
			setCountry('Select a country');
			setRegionCode('Select a region code');
			setVisitPurposeShort('Select a visit purpose short');
			setVisitPurposeInDetail('');
			setVisitOutcomeShort('Select a visit outcome short');
			setVisitOutcomeInDetail('');
			refreshData();
			alert(result.data.messageForClient);
			setOpenConfirmationDetailForVE(false);
			
		}
	}

	function cancelSubmit(){
		setOpenConfirmationDetailForVE(false);
		handleLogout();
	}
	function handleCustomerPerson(e){
		setCustomerPerson(e.target.value);
	}
	function handleCountry(e){
		setCountry(e.target.value);
		if(e.target.value != "India"){setDisable(true)}
		else{ setDisable(false)}
	}

	function handleRegionId(e){
		setRegionCode(e.target.value);
	}

	const [constomerPersonlist, setconstomerPersonlist ] = useState([])
	async function handleCustomerName(selectedOption){
		setconstomerPersonlist([])
		console.log("selectedOption:",selectedOption.value);
		console.log("selectedOption label:",selectedOption.label);
		// setCustomerName(selectedOption.value);
		setCustomerName({
			label: selectedOption.label,
			value: selectedOption.value
		});
		setDisableForCustomerPerson(false);
		const contactPerson = await fetchContactPerson(selectedOption.value.split(" - ")[1]);
		console.log("contactPerson:",contactPerson);
		const contactNameAndCode = contactPerson.contactPerson.map((item, ind)=>({ 
			label: `${item.contactPersonName} - ${item.contactPersonCode}`,
			id: item._id
		}))
		console.log("contactNameAndCode:",contactNameAndCode);
		setSelectCustomerPerson(contactNameAndCode[0])
		setOptionsForCustomerPerson(contactNameAndCode);
		setIsNewCustomerPerson(false)
		setNewCustomer(false)
			// constomerPersonlist.push(`${item.contactPersonName} - ${item.contactPersonCode}`)
		if(contactPerson.country[0]?.country){
			setCountry(contactPerson.country[0].country)
			setRead(true);
		}else{
			setCountry('India')
			setRead(true);	
		}
		setDisplayFieldForRegion(false);
	}

	function handleVisitPurposeShort(e){
		setVisitPurposeShort(e.target.value)
	}

	function handleVisitOutcomeShort(e){
		setVisitOutcomeShort(e.target.value)
	}

	// function handleStart(e){
	// 	setStartTime(e.target.value)
	// }

	// function handleEndTime(e){
	// 	if(startTime > e.target.value){
	// 		console.log("tt");
	// 		setError((pre)=>{
	// 			return {
	// 				...pre,
	// 				errForEndTime: "End time should not be less than start time"
	// 			}
	// 		});
	// 		setEndTime('');
	// 	}else{
	// 		console.log("ff");
	// 		setEndTime(e.target.value);
	// 					setError((pre)=>{
	// 			return {
	// 				...pre,
	// 				errForEndTime: ""
	// 			}
	// 		});
	// 	}
	// }

	function handleStart(e){
		console.log("handle-start:",e);
		// setStartTime(e);
		// setStartTime(`${e.hour()}:${e.minute()}`);

		if(endTime < e){
			console.log("tt");
			setError((pre)=>{
				return {
					...pre,
					errForStartTime: "Start time should not be greater than end time."
				}
			});
			setStartTime('');
		}else{
			console.log("ff:",e);
			setStartTime(e);
			// setEndTime(`${e.hour()}:${e.minute()}`);
			setError((pre)=>{
				return {
					...pre,
					errForStartTime: ""
				}
			});
		}
	}

	function handleEndTime(e){
		console.log("handle-end");
		
		if(startTime > e){
			console.log("tt");
			setError((pre)=>{
				return {
					...pre,
					errForEndTime: "End time should not be less than start time"
				}
			});
			setEndTime('');
		}else{
			console.log("ff");
			setEndTime(e);
			// setEndTime(`${e.hour()}:${e.minute()}`);
			setError((pre)=>{
				return {
					...pre,
					errForEndTime: ""
				}
			});
		}
	}

	function handleVisitType(e){
		console.log("e.target.value:",e.target.value);
		
		setVisitType(e.target.value)
	}

	function handleVisitContactType(e){
		setVisitContactType(e.target.value)
	}

	function handleLogout(){
		try {
			const response = logout();
			// console.log("response:",response);
			response.then(res=>{
				console.log("logout successfully:",res);
				if(res.data.success){
					navigate('/')
				}
			})
		} catch (error) {
			console.log("Logout:",error);
		}
	}


	const loadOptions = async (search, loadedOptions, { page }) => {
		const limit = 20
		console.log("search:",search);
		// let response;
		const response = await fetchCustomerCode(search, page, limit, userInfo?.employeeCode);
		console.log("response:",response.customers.length);
		if( search && page === 1 && response.customers.length === 0 ){
			console.log("No customer data:");
			setNewCustomerName('');
			setCustomerName();
			setContentForPopup("The specified customer name was not found in our records. Please proceed to add a new customer.");
			setOptionsForCustomerPerson([])
			setOpenPopupForSave(false);
			setOpenPopupForNewCustomerPerson(false);
			setOpenPopupForCancelInVisitEntry(false)
			setOpenPopupForNewCustomer(true);
			setDisableForCustomerPerson(false);
			// return {
			// 	options: {},
			// 	hasMore: false
			// }
		}
		
		return {
			options: response.customers.map(user => ({
				label: `${user.customerName} - ${user.customerCode}`,
				value: `${user.customerName} - ${user.customerCode}`,
			})),
			hasMore: response.hasMore,  // tells AsyncPaginate whether to fetch more
			additional: {
				page: page + 1 // increment page for next fetch
			}
		};
	};

	
	// const loadOptions = useCallback(
	// 		async (search, loadedOptions, { page }) => {
	// 		const limit = 20
	// 		console.log("search:",search);
	// 		// let response;
	// 		const response = await fetchCustomerCode(search, page, limit, userInfo?.employeeCode);
	// 		console.log("response:",response.customers.length);
	// 		if( search && page === 1 && response.customers.length === 0 ){
	// 			console.log("No customer data:");
	// 			setNewCustomerName('');
	// 			setCustomerName();
	// 			setContentForPopup("The specified customer name was not found in our records. Please proceed to add a new customer.");
	// 			setOptionsForCustomerPerson([])
	// 			setOpenPopupForSave(false);
	// 			setOpenPopupForNewCustomerPerson(false);
	// 			setOpenPopupForCancelInVisitEntry(false)
	// 			setOpenPopupForNewCustomer(true);
	// 			setDisableForCustomerPerson(false);
	// 			return {
	// 				options: []
	// 			}
	// 		}else{
	// 			console.log("False");
	// 		}
			
	// 		return {
	// 			options: response.customers.map(user => ({
	// 				label: `${user.customerName} - ${user.customerCode}`,
	// 				value: `${user.customerName} - ${user.customerCode}`,
	// 			})),
	// 			hasMore: response.hasMore,
	// 			additional: {
	// 				page: page + 1
	// 			}
	// 		};
	// 	},
	// 	[]
	// );



	function handleProceedNewCustomer(){
		// if( contentForPopup === "Would you like to cancel the form and sign out?"){
		// 	return navigate('/')
		// }
		setCountry("India");
		setRead(false);	
		setSelectCustomerPerson(null);
		setError((pre)=>{
			return {
				...pre,
				errorForCountry: ''
			}
		})
		setDisplayFieldForRegion(true);
		setDisable(false);
		setNewCustomer(true);
		setOpenPopupForNewCustomer(false);
	}

	async function handleProceedBriefDetailOfVisitEntry(){
		// console.log("contactPerson in :",contactPerson);
		// console.log("CurrentDate in :",CurrentDate);
		// console.log("customerVisitDate :",customerVisitDate);
		
		let visitEntry = {};
		visitEntry = {
			empCode: userInfo?.employeeCode,
			empName: userInfo?.employeeName,
			currentDateAndTime: CurrentDate,
			customerVisitDate: customerVisitDate,
			// visitStartTime: startTime,
			// visitEndTime: endTime,
			// visitStartTime: `${startTime.hour()}:${startTime.minute()}`,
			// visitEndTime: `${endTime.hour()}:${endTime.minute()}`,
			visitStartTime: `${startTime.second(0).format('HH:mm:ss A')}`,
			visitEndTime: `${endTime.second(0).format('HH:mm:ss A')}`,
			// visitStartTime: `${startTime.format('h:mm A')}`,
			// visitEndTime: `${endTime.format('h:mm A')}`,
			visitType: visitType,
			visitContactType: visitContactType,
			customerName: customerName?.value,
			// contactPerson: contactPerson,
			contactPerson: contactPerson?.label || textCustomerPerson,
			newCustomerName: textNewCustomerValue,
			// newCustomerName: newCustomerName,
			newCustomerPerson: textNewCustomerPerson,
			country: country,
			region_Id: regionCode,
			visitPurposeShort: visitPurposeShort,
			visitPurposeInDetail: visitPurposeInDetail,
			visitOutcomeShort: visitOutcomeShort,
			visitOutcomeInDetail: visitOutcomeInDetail
		}
		const result = await submitVisitEntry(visitEntry);
		setVisitEntryAllDetails(result.data.data);
		toast(result.data.messageForClient);
		setOpenPopupForSave(false);
		setOpenConfirmationDetailForVE(true);
	}

	// function 

	function handleCancelForNewCustomer(){
		setNewCustomer(false);
		setOpenPopupForNewCustomer(false);
		// handleLogout();
	}

	function handleCancelForSaveConfirmation(){
		setOpenPopupForSave(false);
	}

	function handleCancel(value){
		console.log("value:",value);
		setOpenPopupForNewCustomer(false);
		setOpenPopupForSave(false);
		setOpenPopupForNewCustomerPerson(false);
		setOpenPopupForExit(false);
		setOpenPopupForCancelInVisitEntry(true)
		if(value !== "Exit"){
			setContentForPopup("Would you like to cancel the form and sign out?");
		}else{
			setContentForPopup("Would you like to log out of the application?");
		}
	}

	function handleExit(){
		setOpenPopupForNewCustomer(false);
		setOpenPopupForSave(false);
		setOpenPopupForNewCustomerPerson(false);
		setOpenPopupForCancelInVisitEntry(false)
		setOpenPopupForExit(true)
		setContentForPopup("Would you like to log out of the application?");
	}

	function navigateToVisitEntryToUpdate(){
		navigate('/update_visit_entry');
	}

	function handleEdit(){
		// inputReference.current?.scrollIntoView({
		// 	behaviour: 'smooth',
		// 	block: "start"
		// })
		// setOpenConfirmationDetailForVE(false);
		setOpenPopupForSave(false);
		inputReference.current?.focus()
	}

	async function checkCustomerName(value){
		if(!value && !userInfo?.employeeCode){
			setOptionsForNewCustomer([]);
			return
		}
		const result = await checkExactCustomerName(userInfo?.employeeCode, value);
		if(result.exist){
			setError(pre=>{
				return {
					...pre,
					errorFornewCustomerName: `${value} already exists.`
				}
			})
		}else{
			setError(pre=>{
				return {
					...pre,
					errorFornewCustomerName: ``
				}
			})
		}
	}

	async function retrieveOptionForNewCustomerPerson(value){
		// console.log("value:",value);
		// if(!value){
		// 	setOptionsForCustomerPerson([]);
		// 	return
		// }
		setOptionsForCustomerPerson([]);
		// const customerCode = customerName?.value?.split(" - ")[1] || ""
		const exist = await checkExactCustomerPerson(value);
		if(exist.exist){
			setError(pre=>{
				return {
					...pre,
					ErrorFornewCustomerPerson: `${value} already exists.`
				}
			})
		}else{
			setError(pre=>{
				return {
					...pre,
					ErrorFornewCustomerPerson: ``
				}
			})
		}

	}

	async function handleFetchOption(value){
		console.log("value:",value);
		
		if(!value){
			setOptionsForCustomerPerson([]);
			return
		}
		const customerCode = customerName?.value?.split(" - ")[1] || ""
		const query = value?.split(" - ")[0] || value
		// const contactPerson = await fetchContactPerson(customerCode);
		const contactPerson = await fetchContactPerson(customerCode,query);
		console.log("contactPerson:",contactPerson);
		if(contactPerson.contactPerson.length === 0){
			if(!hasProceed){
				setOpenPopupForNewCustomerPerson(true);
				setOptionsForCustomerPerson([])
				setContentForPopup("The expected value does not exist in the customer person record. Would you like to create a new customer person?")
			}
		}else{
			setHasProceed(false);
			setOpenPopupForNewCustomerPerson(false);
			setContentForPopup("")
		}
		const fetchedContactPerson = contactPerson.contactPerson || []
		setOptionsForCustomerPerson(pre=>{ // Below the steps are to remove duplicates.
			const existingIds = new Set(pre.map(item => item.id ));
			console.log("existingIds:",existingIds);
			const additions = fetchedContactPerson
			.filter(item => !existingIds.has(item._id))
			.map(item => ({ id: item._id, label: `${item.contactPersonName} - ${item.contactPersonCode}`}))
			return [...pre, ...additions ]
		})
		
	}

	const handleEnter = (e) => {
		if (e.key === 'Enter') {
			console.log("handle Enter:",e); // do something with the value
		}
	};

	function handleNewCustomerPerson(){
		setIsNewCustomerPerson(true);
		setHasProceed(true)
		setOpenPopupForNewCustomerPerson(false);
		setContentForPopup('')
		setTextCustomerPeron('');
		setSelectCustomerPerson(null);
	}

	function handleQuiteForNewCustomerPerson(){
		setIsNewCustomerPerson(false)
		setOpenPopupForNewCustomerPerson(false);
		setContentForPopup('')
		setTextCustomerPeron('');
		setSelectCustomerPerson(null);
	}

	return (
		<div className='w-full h-screen flex flex-col justify-center items-center font-poppins'>
			<div className=' w-11/12 md:w-11/12 h-full flex flex-col'>
				<Header heading="Visit Entry" value="Logout"  booleanForLogout={true} handleFunction={handleLogout}/>
				<div className='flex flex-col justify-center items-center py-5 lg:py-0'>


					<form onSubmit={beforeSubmit} className='w-full flex flex-col bg-blue-50 rounded-2xl pt-3 px-2 md:px-5'>
						<div className=''>
							{/* <div>
								<h4 className='text-lg font-semibold md:text-center py-10'>Transaction No:<span className='font-normal text-primary ps-1'>{transactionNumber && transactionNumber }</span></h4>
							</div> */}
							<div className='flex flex-col lg:flex-row lg:justify-between'>
								{/* <p >Emp code: <span className='text-primary'>{userInfo?.employeeCode}</span></p> */}
								<p >Emp name: <span className='text-primary'>{userInfo?.employeeName}</span></p>
								{console.log("c d & t:",CurrentDate.toLocaleString())}
								{/* {console.log("c d & t:",CurrentDate.toLocaleString())} */}
								<p>Current D & T: <span className='text-primary'>{CurrentDate.toLocaleString('sv-IN')}</span></p>
								{/* <p>Current D & T: <span className='text-primary'>{`${CurrentDate.split("T")[0]} ${CurrentDate.split("T")[1]}`}</span></p> */}
								{/* <p>Current Time: <span className='profile'>{customerVisitDate.split("T")[1]}</span></p> */}
							</div>
						</div>
						<div className='flex flex-col gap-5 lg:grid lg:grid-cols-4 lg:gap-9 py-5'>
							{/* <div className='w-full grid grid-cols-2 justify-between gap-8'>
								<TextField name="personId" label="Person Id" stateValue={personID} setterFunction={setPersonID} placeholder='Enter the person id'/>
							</div> */}
							<div className='w-full flex flex-col md:grid md:grid-cols-3 lg:flex lg:flex-col gap-5 lg:gap-2'>
								{/* <DateTime name="transactionDate" label="Transaction Date" stateValue={transactionDate} setterFunction={setTransactionDate}/> */}
								{/* <DateTime name="customerVisitDate" label="Visit Date" stateValue={customerVisitDate} setterFunction={setCustomerVisitData}/> */}
								<DateField inputReference={inputReference} max={currentDateAndTime().split('T')[0]} name="customerVisitDate" label="Customer Visit Date" stateValue={customerVisitDate} setterFunction={setCustomerVisitData}/>
								<div className='grid grid-cols-4 md:col-span-2 lg:flex lg:flex-col gap-2 md:gap-5 lg:gap-2'>	
									<TimeInput 
										name="visitStartTime" 
										id="visitStartTime" 
										label="Visit Start Time" 
										value={startTime} 
										error={error.errForStartTime} 
										setterFunction={handleStart}
										style={`col-span-2  lg:flex lg:flex-col lg:gap-1 `}
										/>
									<TimeInput 
										name="endTime" 
										id="endTime" 
										label="Visit End Time" 
										value={endTime} 
										error={error.errForEndTime} 
										setterFunction={handleEndTime}
										style={`col-span-2  lg:flex lg:flex-col lg:gap-1 `}
									/>
								</div>
								<DropDown 
									name="visitType" 
									label="Visit Type" 
									stateValue={visitType} 
									setterFunction={handleVisitType} 
									placeholder="Select a visit type" 
									options={typeCD} 
									option1={typeDescription} 
									width={52}
									error={error.errorForVisitType}
									/>
								<DropDown 
									name="visitContactType" 
									label="Visit Contact Type" 
									stateValue={visitContactType} 
									setterFunction={handleVisitContactType} 
									placeholder="Select a visit contact type" 
									options={codeForVisitContactType} 
									option1={description} 
									width={52} colSpan=""
									error={error.errorForVisitContactType}
								/>
							</div>
							{/* <div className='w-full grid grid-cols-3 gap-8'>
							</div> */}
							<div >
							
								{
									isThereNewCustomer ? 
									<div className={`w-full flex flex-col md:flex-row lg:flex-col gap-2`}>
										{/* <TextField name="newCustomerName" label="New Customer Name" stateValue={newCustomerName} setterFunction={setNewCustomerName} placeholder='e.g., John Doe' /> */}
										{/* <TextField name="newCustomerPerson" label="New Customer Person" stateValue={newCustomerPerson} setterFunction={setNewCustomerPerson} placeholder='Enter the new customer person' /> */}
										{/* <TextAndDropdown
											name="newCustomerName"
											label="New Customer Name"
											selectedValue={selectNewCustomer}
											textValue={textNewCustomerValue}
											options={optionsForNewCustomer}
											setInputValue={setTextNewCustomerValue}
											setSelectInputValue={setSelectNewCustomer}
											fetchOptions={checkCustomerName}
											error={error.errorFornewCustomerName}
										/> */}
										<TextField 
											name="newCustomerName"
											label="New Customer Name"
											stateValue={textNewCustomerValue}
											setterFunction={setTextNewCustomerValue}
											fetchOptions={checkCustomerName}
											error={error.errorFornewCustomerName}
										/>
										{/* <TextAndDropdown
											name="newCustomerPerson"
											label="New Customer Person"
											selectedValue={selectNewContactPerson}
											textValue={textNewCustomerPerson}
											options={optionsForCustomerPerson}
											setInputValue={setTextNewCustomerPeron}
											setSelectInputValue={setSelectNewCustomerPerson}
											fetchOptions={retrieveOptionForNewCustomerPerson}
											error={error.ErrorFornewCustomerPerson}
										/> */}
										<TextField 
											name="newCustomerPerson"
											label="New Customer Person"
											stateValue={textNewCustomerPerson}
											setterFunction={setTextNewCustomerPeron}
											fetchOptions={retrieveOptionForNewCustomerPerson}
											error={error.ErrorFornewCustomerPerson}
										/>
									</div>
									:
									isNewCustomerPerson ?
									<div className={`w-full flex flex-col md:flex-row lg:flex-col gap-2 ${newCustomerName ? `hidden` : ``}`}>
										<SearchableDropDown
											value={customerName}
											label="Customer Name"
											name="customerName"
											placeholder="Search customer name..."
											loadedOptions={loadOptions}
											additional={1}
											debounceTimeout={500} // Time to trigger api.
											handleCustomerName={handleCustomerName}
										/>
										{/* <TextAndDropdown
											name="newCustomerPerson"
											label="New Customer Person"
											selectedValue={selectNewContactPerson}
											textValue={textNewCustomerPerson}
											options={optionsForCustomerPerson}
											setInputValue={setTextNewCustomerPeron}
											setSelectInputValue={setSelectNewCustomerPerson}
											fetchOptions={retrieveOptionForNewCustomerPerson}
											error={error.ErrorFornewCustomerPerson}
											handleEnter={handleEnter}
										/>  */}
										<TextField 
											name="newCustomerPerson"
											label="New Customer Person"
											stateValue={textNewCustomerPerson}
											setterFunction={setTextNewCustomerPeron}
											fetchOptions={retrieveOptionForNewCustomerPerson}
											error={error.ErrorFornewCustomerPerson}
										/>
									</div>
									:
									<div className={`w-full flex flex-col md:flex-row lg:flex-col gap-2 ${newCustomerName ? `hidden` : ``}`}>
										{/* <AsyncPaginate 
											loadOptions={loadOptions}
											additional={{ page: 1 }}
											placeholder="Search users..."
											debounceTimeout={300}
										/> */}
										{/* {console.log("customerName:",customerName)} */}
										<SearchableDropDown
											value={customerName}
											label="Customer Name"
											name="customerName"
											placeholder="Search customer name..."
											loadedOptions={loadOptions}
											additional={1}
											debounceTimeout={500}
											handleCustomerName={handleCustomerName}
											error={error.errorForCustomerName} 
											/>
										{/* {console.log("constomerPersonlist:",constomerPersonlist)} */}
										{/* <DropDown name="contactPerson" label="Customer Person" stateValue={contactPerson} setterFunction={handleCustomerPerson} placeholder="Select a customer person" options={constomerPersonlist} width={60}/> */}
										{/* <TextField name="contactPerson" label="Customer Person" stateValue={contactPerson} setterFunction={setCustomerPerson} placeholder='Enter the Customer Person'/> */}
										<TextAndDropdown  // It will be disable mood. when customer name value is exists, it will change to editable mood.
											isDisable={disableForCustomerPerson}
											name="customerPerson"
											label="Customer Person"
											selectedValue={contactPerson}
											textValue={textCustomerPerson}
											options={optionsForCustomerPerson}
											setInputValue={setTextCustomerPeron}
											setSelectInputValue={setSelectCustomerPerson}
											fetchOptions={handleFetchOption}
											error={error.errorForCustomerPerson}
											// handleEnter={handleEnter}
											/>
									</div>
								}
								<div className='relative w-full flex flex-col md:flex-row lg:flex-col gap-2 md:gap-2 lg:gap-1 py-3 lg:py-2'>
									{/* <DropDown 
										name="country" 
										label="Country" 
										stateValue={country} 
										setterFunction={handleCountry} 
										placeholder="Select a country" 
										options={listOfCountry.sort()}
										error={error.errorForCountry}
									/> */}
									<StaticSerachDropDown 
										options={listOfCountry.sort()} 
										lable="Country"
										name="country"
										stateValue={country}
										setCountry={setCountry}
										error={error.errorForCountry}
										editable={isRead}
									/>
									{ 
										displayFieldForRegion ? 
										<DropDown
											name="regionCode" 
											label="Region Code" 
											stateValue={regionCode} 
											setterFunction={handleRegionId} 
											placeholder="Select a region code" 
											options={listOfRegionCode} 
											option1={listOfRegionName} 
											width={60} 
											disable={disabled}
											error={error.errorForRegion}
										/>
										:
										""
									}
								</div>
							</div>
							<div className='w-full col-span-2 flex flex-col gap-5 lg:gap-2'>
								<DropDown 
									name="visitPurposeShort" 
									label="Visit Purpose Short" 
									stateValue={visitPurposeShort} 
									setterFunction={handleVisitPurposeShort} 
									placeholder="Select a visit purpose short" 
									options={code} 
									option1={purposeDescription} 
									width={52}
									error={error.errorForVisitPurposeShort}
									/>
								<TextArea 
									name="visitPurposeInDetail" 
									label="Visit Purpose In Detail" 
									stateValue={visitPurposeInDetail} 
									setterFunction={setVisitPurposeInDetail} 
									placeholder='Enter the visit purpose in detail'
									error={error.errorForVisitPurposeInDetail}
									/>

								<DropDown 
									name="visitOutcomeShort" 
									label="Visit Outcome Short" 
									stateValue={visitOutcomeShort} 
									setterFunction={handleVisitOutcomeShort} 
									placeholder="Select a visit outcome short" 
									options={codeForOutcomeShort} 
									option1={outcomeDescription} 
									width={52}
									error={error.errorForVisitOutcomeShort}
									/>
								<TextArea 
									name="visitOutcomeInDetail" 
									label="Visit Outcome In Detail" 
									stateValue={visitOutcomeInDetail} 
									setterFunction={setVisitOutcomeInDetail} 
									placeholder='Enter the visit out come in detail'
									error={error.errorForVisitOutcomeInDetail}
								/>
							</div>
							{/* <div className='w-full grid grid-cols-3'>
								<DropDown name="visitPurposeShort" label="Visit Purpose Short" stateValue={visitPurposeShort} setterFunction={handleVisitPurposeShort} placeholder="Select a visit purpose short" options={code} option1={purposeDescription} width={52}/>
								<TextArea name="visitPurposeInDetail" label="Visit Purpose In Detail" stateValue={visitPurposeInDetail} setterFunction={setVisitPurposeInDetail} placeholder='Enter the visit purpose in detail' colspan="col-span-2"/>

							</div> */}
							{/* <div className='w-full flex flex-col gap-9'>
								<DropDown name="visitOutcomeShort" label="Visit Outcome Short" stateValue={visitOutcomeShort} setterFunction={handleVisitOutcomeShort} placeholder="Select a visit outcome short" options={codeForOutcomeShort} option1={outcomeDescription} width={52}/>
								<TextArea name="visitOutcomeInDetail" label="Visit Outcome In Detail" stateValue={visitOutcomeInDetail} setterFunction={setVisitOutcomeInDetail} placeholder='Enter the visit out come in detail'/>
							</div> */}

							<div className='mt-3 flex flex-row gap-2'>
								<SubmitButton 
									nameForButton={valueForButton}
									value1="Submit" 
									value2="Please Wait..." 
									loadingValue={loading} 
									setterfunction={setLoading}
									width='w-24'
									height='h-12'
								/>

								{/* <Button 
									width="w-24"
									value={edit}
									onClick={handleEdit}
								/> */}

								<Button 
									width="w-24"
									height="h-12"
									value={cancel}
									onClick={handleCancel}
								/>
							</div>
						</div>
						{/* <div className='flex flex-col gap-16'>
							<div className='w-full flex flex-row justify-between gap-5'>
								<DateTime name="transactionDate" label="Transaction Date" stateValue={transactionDate} setterFunction={setTransactionDate}/>
								<TextField name="newCustomerName" label="New Customer Name" stateValue={newCustomerName} setterFunction={setNewCustomerName} placeholder='e.g., John Doe' />
								<DropDown name="country" label="Country" stateValue={country} setterFunction={handleCountry} placeholder="Select a country" options={listOfCountry}/>
							</div>
							<div className='flex flex-row justify-between '>
								<DropDown name="regionCode" label="Region Code" stateValue={regionCode} setterFunction={handleRegionId} placeholder="Select a region code" options={listOfRegionCode} option1={listOfRegionName} width={60} disable={disabled}/>
								<DropDown name="customerName" label="Customer Code" stateValue={customerName} setterFunction={handleCustomerCode} placeholder="Select a customer code" options={listOfCustomerCode} option1={listOfCustomerName} width={60}/>
								<TextField name="contactPerson" label="Customer Man Code" stateValue={contactPerson} setterFunction={setCustomerPerson} placeholder='Enter the Customer Man Code'/>
							</div>
							<div className='flex flex-row justify-between '>
								<TextField name="newContact" label="New Contact" stateValue={newContact} setterFunction={setNewContact} placeholder='Enter the New Contact'/>
								<TextField name="personId" label="Person Id" stateValue={personID} setterFunction={setPersonID} placeholder='Enter the person id'/>
								<DateTime name="customerVisitDate" label="Visit Date" stateValue={customerVisitDate} setterFunction={setCustomerVisitData}/>
							</div>
							<div className='w-full flex flex-row gap-5'>
								<DropDown name="visitPurposeShort" label="Visit Purpose Short" stateValue={visitPurposeShort} setterFunction={handleVisitPurposeShort} placeholder="Select a visit purpose short" options={code} option1={purposeDescription} width={52}/>
								<TextArea name="visitPurposeInDetail" label="Visit Purpose" stateValue={visitPurposeInDetail} setterFunction={setVisitPurposeInDetail} placeholder='Enter the visit purpose'/>
							</div>
							<div className='w-full flex flex-row gap-5 '>
								<DropDown name="visitOutcomeShort" label="Visit outcome short" stateValue={visitOutcomeShort} setterFunction={handleVisitOutcomeShort} placeholder="Select a visit outcome short" options={codeForOutcomeShort} option1={outcomeDescription} width={52}/>
								<TextArea name="visitOutcomeInDetail" label="Visit outcome" stateValue={visitOutcomeInDetail} setterFunction={setVisitOutcomeInDetail} placeholder='Enter the visit out come'/>
							</div>
							<div className='w-full flex flex-row gap-5 '>
								<DropDown name="visitType" label="Visit Type" stateValue={visitType} setterFunction={handleVisitType} placeholder="Select a visit type" options={typeCD} option1={typeDescription} width={52}/>
								<DropDown name="visitContactType" label="Visit Contact Type" stateValue={visitContactType} setterFunction={handleVisitContactType} placeholder="Select a visit contact type" options={codeForVisitContactType} option1={description} width={52}/>
							</div>
							<div className='w-full flex flex-row gap-5'>
								<TimeInput name="startTime" id="startTime" label="Start Time" value={startTime} setterFunction={setStartTime}/>
								<TimeInput name="endTime" id="endTime" label="End Time" value={endTime} setterFunction={setEndTime}/>
							</div>
							<div className='mt-3'>
								<SubmitButton value1="Submit" value2="Please Wait..." loadingValue={loading} setterfunction={setLoading} />
							</div>
						</div> */}
					</form>
				</div>
			</div>

			{/* Pop up  */}
			{ 
				openPopupForCancelInVisitEntry ? 
				<Popup 
					value={contentForPopup}
					setNewCustomer={setNewCustomer} 
					// onClose={()=> setOpenPopupForCancelInVisitEntry(false)}
					handleFunction1={handleLogout}
					handleFunction2={()=> setOpenPopupForCancelInVisitEntry(false)}
				/> :
				openPopupForNewCustomer ?
				<Popup 
					value={contentForPopup}
					setNewCustomer={setNewCustomer}
					// onClose={()=> setOpenPopupForNewCustomer(false)}
					handleFunction1={handleProceedNewCustomer}
					// handleFunction3={handleLogout}
					handleFunction2={handleCancelForNewCustomer}
				/> : openPopupForSave ? 
				<Popup 
					value={contentForPopup}
					openPopupForSave={openPopupForSave}
					onClose={()=> setOpenPopupForSave(false)}
					handleFunction1={handleProceedBriefDetailOfVisitEntry}
					handleFunction2={handleEdit}
					// handleFunction3={handleEdit}
				/> : openPopupForExit 
				?
				<Popup 
					value={contentForPopup}
					openPopupForSave={openPopupForSave}
					onClose={()=> setOpenPopupForSave(false)}
					handleFunction1={handleLogout}
					handleFunction2={()=>setOpenPopupForExit(false)}
					// handleFunction3={handleEdit}
				/>
				: openConfirmationDetailForVE ? 
				<ConfirmationPopup 
					values={visitEntryAllDetails} 
					handleFunction1={newVisitEntry} 
					// handleFunction2={handleEdit}
					handleFunction3={handleExit}
					// action={isUpdate}
				/> : popupForNewCustomerPerson ?
				<Popup 
					value={contentForPopup}
					handleFunction1={handleNewCustomerPerson}
					handleFunction2={handleQuiteForNewCustomerPerson}
				/> :
				``
			}
		</div>
	)
}

