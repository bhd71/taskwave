
import { TaskPriority, taskPriorityValues, TaskStatus, taskStatusValues } from '@/app/lib/enums/task.enums';
import { Button } from '@/components/ui/button';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Controller, useForm } from 'react-hook-form';

export interface ITaskForm {
  name: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedUserId?: number;
}

interface IProps {
  label: string;
  onSubmitHandler: (data: ITaskForm) => void;
}

export const TaskForm = ({ label, onSubmitHandler }: IProps) => {
  const { register, handleSubmit, control } = useForm<ITaskForm>();

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmitHandler)}
        className={'flex flex-col gap-4 items-end'}
      >
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="board_name" placeholder="Name" {...register('name')} />
        </Field>
        <Field>
          <FieldLabel htmlFor="description">Description</FieldLabel>
          <Input
            id="description"
            placeholder="Description"
            {...register('description')}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="priority">Priority</FieldLabel>
          <Controller
            name="priority"
            control={control}
            defaultValue={TaskPriority.MEDIUM}
            render={({ field }) => (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  {taskPriorityValues.map((priority) => (
                    <SelectItem key={priority} value={priority}>
                      {priority}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        
        <Field> 
          <FieldLabel htmlFor="status">Status</FieldLabel>
          <Controller
            name="status"
            control={control}
            defaultValue={TaskStatus.TO_DO}
            render={({ field }) => (
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {taskStatusValues.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Button type={'submit'}>{label}</Button>
      </form>
    </div>
  );
};
