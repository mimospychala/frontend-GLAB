import { useNavigate } from "react-router-dom";
import ContainerForm from "../components/container/ContainerForm.jsx";
import { createContainer } from "../api/containers";

export default function CreateContainerPage() {
  const navigate = useNavigate();

  async function onSubmit(values) {
    const created = await createContainer(values);
    navigate(`/containers/${created.id}`);
  }

  return (
    <ContainerForm
      title="Container erstellen"
      submitLabel="Erstellen"
      initialValues={{
        name: "",
        description: "",
        imageUrls: [""],
        askingPrice: "",
      }}
      onSubmit={onSubmit}
      onCancel={() => navigate("/discover")}
    />
  );
}
