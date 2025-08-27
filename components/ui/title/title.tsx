interface Props {
  title: string;
}
export const Title = ({title}: Props) => {
  return (
    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
      {title}
    </h1>
  );
};
