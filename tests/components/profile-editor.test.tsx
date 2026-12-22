import {cleanup, fireEvent, render, screen} from "@testing-library/react";
import {afterEach, expect, test, vi} from "vitest";
import {Editor} from "@/features/profile/editor";
import {blank} from "@/features/profile/validation";

afterEach(cleanup);
test("cancel discards changes, save errors retain input and focus",async()=>{
  const save=vi.fn().mockResolvedValueOnce({status:"invalid",field:"username",message:"Unavailable"})
    .mockResolvedValueOnce({status:"saved"});
  render(<Editor initial={blank} save={save}/>);
  fireEvent.click(screen.getByText("Edit profile"));
  fireEvent.change(screen.getByLabelText("Username"),{target:{value:"draft"}});
  fireEvent.click(screen.getByText("Cancel"));
  expect(save).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText("Edit profile"));
  const input=screen.getByLabelText("Username") as HTMLInputElement;
  expect(input.value).toBe("");
  fireEvent.change(input,{target:{value:"sample"}});
  fireEvent.click(screen.getByText("Save"));
  expect(await screen.findByRole("alert")).toBeTruthy();
  expect(document.activeElement).toBe(input);
  expect(input.value).toBe("sample");
  fireEvent.click(screen.getByText("Save"));
  expect(await screen.findByText("Profile saved.")).toBeTruthy();
});
