import './App.css'
import ControlField from './component/Forms/ControlField'
import FormAction from './component/Forms/FormAction'
import SimpleForm from './component/Forms/SimpleForm'
import UncontrolledField from './component/Forms/UncontrolledField'
import HookForm from './component/HookForm/HookForm'
import FamilyTree from './component/FamilyTree/FamilyTree'
import ProductManagement from './component/ProductManagement/ProductManagement'

function App() {

  return (
    <>
      <SimpleForm/>
      <FormAction/>
      <ControlField/>
      <UncontrolledField/>
      <HookForm/>
      <ProductManagement/>
      <FamilyTree/>
    </>
  )
}

export default App
