import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../components/ui/Loading.jsx";
import ErrorAlert from "../components/ui/ErrorAlert.jsx";
import ContainerForm from "../components/container/ContainerForm.jsx";
import { fetchContainerById, updateContainer } from "../api/containers";
import { useCurrentUser } from "../api/session";

export default function EditContainerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useCurrentUser();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [container, setContainer] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError("");
      try {
        const c = await fetchContainerById(id);

        if (!user || c.ownerId !== user.id) {
          setError("Du darfst diesen Container nicht bearbeiten.");
          setLoading(false);
          return;
        }

        setContainer(c);
      } catch (err) {
        setError(err?.message || "Could not load container");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id, user]);

  async function onSubmit(values) {
    await updateContainer(id, values);
    navigate(`/containers/${id}`);
  }

  if (loading) return <Loading />;
  if (!container) return <ErrorAlert message={error || "Not found"} />;

  return (
    <ContainerForm
      title="Container bearbeiten"
      submitLabel="Speichern"
      initialValues={{
        name: container.name,
        description: container.description,
        imageUrls: container.imageUrls || [],
        askingPrice: container.askingPrice ?? "",
      }}
      onSubmit={onSubmit}
      onCancel={() => navigate(`/containers/${id}`)}
    />
  );
}
