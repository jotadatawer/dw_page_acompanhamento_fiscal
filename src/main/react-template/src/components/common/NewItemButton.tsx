import React from "react";
import { useNavigate } from "react-router-dom";
import { PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NewItemButtonProps {
  redirectRoute: string;
}

const NewItemButton: React.FC<NewItemButtonProps> = ({ redirectRoute }) => {
  const navigate = useNavigate();

  return (
    <Button type="button" onClick={() => navigate(redirectRoute)} size="icon">
      <PlusIcon />
    </Button>
  );
};

export default NewItemButton;
