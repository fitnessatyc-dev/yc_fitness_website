import { redirect } from "react-router-dom";
export async function logout() {
  console.log('safdkjl;adjfkl;s');
  await localStorage.removeItem('token')
  return redirect("/");
}