import React, {useState} from "react";
import {SafeAreaView, View, Text, TextInput, Pressable, ScrollView, ActivityIndicator, Alert, StyleSheet} from "react-native";
import * as SecureStore from "expo-secure-store";
import {StatusBar} from "expo-status-bar";

const NAVY="#071A36", PANEL="#10294A", ICE="#8EDCFF", WHITE="#F2F8FF", MUTED="#B6CBE5";
const API="https://api-v2.appdeploy.ai/app/artemis-py2sx6";

export default function App(){
 const [mode,setMode]=useState<"home"|"text"|"url"|"history">("home");
 const [value,setValue]=useState("");
 const [busy,setBusy]=useState(false);
 const [result,setResult]=useState<any>(null);
 const [history,setHistory]=useState<any[]>([]);
 const [token,setToken]=useState("");
 const [showToken,setShowToken]=useState(false);
 async function saveToken(){const t=token.trim(); if(!t){Alert.alert("Sign-in required","Paste your secure Artemis access token only if the app's native sign-in flow has been provisioned.");return;} await SecureStore.setItemAsync("artemis_access_token",t);setShowToken(false);Alert.alert("Saved","Access token stored securely on this device.");}
 async function request(path:string,method="GET",body?:any){
   const t=await SecureStore.getItemAsync("artemis_access_token");
   if(!t) throw new Error("Native sign-in has not been connected yet. Your existing web sign-in session cannot be reused automatically.");
   const r=await fetch(API+path,{method,headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:body?JSON.stringify(body):undefined});
   const data=await r.json(); if(!r.ok) throw new Error(data?.message||data?.error||"Request failed"); return data;
 }
 async function scan(){if(!value.trim())return;setBusy(true);setResult(null);try{const data=await request(mode==="url"?"/api/scan/url":"/api/scan/text","POST",mode==="url"?{url:value,shareWithGoogle:false}:{text:value});setResult(data);}catch(e:any){Alert.alert("Unable to scan",e.message);}finally{setBusy(false);}}
 async function loadHistory(){setBusy(true);try{const data=await request("/api/scans");setHistory(Array.isArray(data)?data:(data.scans||[]));setMode("history");}catch(e:any){Alert.alert("History unavailable",e.message);}finally{setBusy(false);}}
 const Button=({label,onPress,secondary=false}:any)=><Pressable onPress={onPress} style={[s.button,secondary&&s.secondary]}><Text style={[s.buttonText,secondary&&{color:ICE}]}>{label}</Text></Pressable>;
 return <SafeAreaView style={s.safe}><StatusBar style="light"/><ScrollView contentContainerStyle={s.container}>
  <View style={s.brand}><View style={s.orb}><Text style={{fontSize:30,color:ICE}}>☾</Text></View><Text style={s.word}>ARTEMIS</Text><Text style={s.tag}>YOUR POWER. YOUR PROTECTION.</Text></View>
  {mode==="home"? <><Text style={s.eyebrow}>YOUR DIGITAL SAFETY COMPANION</Text><Text style={s.heading}>Pause before you trust.</Text><Text style={s.body}>A little more awareness can make a meaningful difference.</Text>
   <View style={s.panel}><Text style={s.panelTitle}>What would you like to check?</Text><Button label="Analyse a message" onPress={()=>{setValue("");setMode("text");}}/><Button label="Check a suspicious link" secondary onPress={()=>{setValue("");setMode("url");}}/><Button label="View scan history" secondary onPress={loadHistory}/></View>
   <Text style={s.note}>Artemis helps you assess suspicious content. It cannot guarantee that a message or link is safe.</Text>
  </>:mode==="text"||mode==="url"? <><Pressable onPress={()=>setMode("home")}><Text style={s.back}>‹  Back</Text></Pressable><Text style={s.heading}>{mode==="url"?"Check a link":"Analyse a message"}</Text><Text style={s.body}>{mode==="url"?"Paste the full link you are unsure about.":"Paste the suspicious SMS, email, chat or offer."}</Text><TextInput multiline value={value} onChangeText={setValue} placeholder={mode==="url"?"https://example.com": "Paste message here..."} placeholderTextColor="#8197B4" style={s.input}/><Button label={busy?"Analysing...":"Analyse with Artemis"} onPress={scan}/>{busy&&<ActivityIndicator color={ICE} style={{marginTop:18}}/>}{result&&<View style={s.panel}><Text style={s.panelTitle}>Analysis received</Text><Text style={s.body}>{JSON.stringify(result,null,2)}</Text></View>}</>
  : <><Pressable onPress={()=>setMode("home")}><Text style={s.back}>‹  Back</Text></Pressable><Text style={s.heading}>Scan history</Text>{history.length===0?<Text style={s.body}>No scan records to show.</Text>:history.map((x,i)=><View key={x.id||i} style={s.panel}><Text style={s.panelTitle}>{x.type||"Scan"}</Text><Text style={s.body}>{x.createdAt||x.created_at||""}</Text></View>)}</>}
  <View style={s.footer}><Text style={s.footerText}>A product of Etela Technologies Solutions (E-Tech)</Text><Text style={s.footerText}>ARTEMIS  •  DIGITAL AWARENESS</Text></View>
 </ScrollView></SafeAreaView>
}
const s=StyleSheet.create({safe:{flex:1,backgroundColor:NAVY},container:{padding:24,paddingTop:36,flexGrow:1},brand:{alignItems:"center",marginBottom:42},orb:{width:76,height:76,borderRadius:38,borderWidth:1,borderColor:ICE,alignItems:"center",justifyContent:"center",backgroundColor:"#0B2850",marginBottom:12},word:{color:WHITE,fontSize:24,fontWeight:"700",letterSpacing:6},tag:{color:ICE,fontSize:9,letterSpacing:2,marginTop:8},eyebrow:{color:ICE,fontSize:10,letterSpacing:2,marginBottom:12},heading:{color:WHITE,fontSize:32,fontWeight:"700",lineHeight:39},body:{color:MUTED,fontSize:15,lineHeight:24,marginTop:12,marginBottom:20},panel:{backgroundColor:PANEL,borderRadius:22,padding:20,marginTop:16,borderWidth:1,borderColor:"#24466C"},panelTitle:{color:WHITE,fontSize:17,fontWeight:"600",marginBottom:14},button:{backgroundColor:ICE,padding:16,borderRadius:14,alignItems:"center",marginTop:12},secondary:{backgroundColor:"#17385D",borderWidth:1,borderColor:"#477DEB"},buttonText:{color:NAVY,fontWeight:"700",fontSize:15},note:{color:"#91A9C8",fontSize:12,lineHeight:19,marginTop:22},back:{color:ICE,fontSize:16,marginBottom:26},input:{minHeight:150,textAlignVertical:"top",backgroundColor:PANEL,color:WHITE,borderColor:"#31547A",borderWidth:1,borderRadius:16,padding:16,marginVertical:14},footer:{marginTop:"auto",paddingTop:48,alignItems:"center"},footerText:{color:"#829AB8",fontSize:10,marginTop:6,textAlign:"center"}});