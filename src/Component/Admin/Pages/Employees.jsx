import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"
export default function Employees() {
  let [empData,setEmpData]= useState({});
  let handleChange =(e)=>{
      let{name,value} = e.target;
      setEmpData({...empData,[name]:value});
      console.log(empData)
  }
  
  return (
    <>  
    <Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
    <CardAction>
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline" className="">Add Employee</Button>
        </DialogTrigger>
        <DialogContent className="max-h-[80vh] overflow-y-auto rounded-xl">
          <DialogHeader>
            <DialogTitle>Employee Form</DialogTitle>
            <DialogDescription>
              Fill the form to add Employee Details
            </DialogDescription>   
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1"> Employee Name</Label>
              <Input id="name-1" name="empName" onChange={handleChange} />
            </Field>
            <Field>
              <Label htmlFor="username-1">Employee Email</Label>
              <Input id="username-1" name="email" onChange={handleChange} />
            </Field>
            <Field>
              <Label htmlFor="department-1">Employee Department</Label>
              <Input id="username-1" name="department"  onChange={handleChange}/>
            </Field>
            <Field>
              <Label htmlFor="username-1">Joining date</Label>
              <Input id="joiningdate-1" type="date" name="joiningDate" onChange={handleChange} />
            </Field>
            <Field>
              <Label htmlFor="username-1">Employee DOB</Label>
              <Input id="dob-1" name="empDob" onChange={handleChange} />
            </Field>
            <Field>
              <Label htmlFor="username-1">Employee Designation</Label>
              <Input id="dob-1" name="empDesignation" onChange={handleChange} />
            </Field>
            <Field>
              <Label htmlFor="username-1">Employee Salary</Label>
              <Input id="dob-1" name="empSalary" onChange={handleChange} />
            </Field>
            <Field>
              <Label htmlFor="username-1">Employee Address</Label>
              <Input id="dob-1" name="empAdress" onChange={handleChange} />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Add Employee</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>

    </CardAction>
  </CardHeader>
  <CardContent>
    <table class=" w-full border-collapse border border-gray-400 ...">
  <thead>
    <tr>
      <th class="border border-gray-300 ...">Emp Name</th>
      <th class="border border-gray-300 ...">Emp Email</th>
      <th class="border border-gray-300 ...">Emp Department</th>
      <th class="border border-gray-300 ...">Emp Joining Date</th>
      <th class="border border-gray-300 ...">Emp Dob</th>
      <th class="border border-gray-300 ...">Emp Designation</th>
      <th class="border border-gray-300 ...">Emp Salary</th>
      <th class="border border-gray-300 ...">Emp Address</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td class="border border-gray-300 ...">{empData.empName}</td>
      <td class="border border-gray-300 ...">{empData.email }</td>
      <td class="border border-gray-300 ...">{empData.department}</td>
      <td class="border border-gray-300 ...">{empData.joiningDate}</td>
      <td class="border border-gray-300 ...">{empData.empDob}</td>
      <td class="border border-gray-300 ...">{empData.empDesignation}</td>
      <td class="border border-gray-300 ...">{empData.empSalary}</td>
      <td class="border border-gray-300 ...">{empData.empAddress}</td>

    </tr>
    
  </tbody>
</table>
  </CardContent>
  <CardFooter>
    <p>Card Footer</p>
  </CardFooter>
</Card>
    </>
    
  )                                                                                                                                                              
}