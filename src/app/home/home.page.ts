/*import { Component } from '@angular/core';
import { unit } from 'mathjs';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  valor: number = 0;
  de: string = "m";
  a: string = "km";
  conversion: string = "masa";
  resultado: number = 0;

  longitud = ["m", "km", "cm", "mm", "hm"];
  masa = ["kg", "g", "mg", "ton"];
  temperatura = ["degC", "degF", "K"];
  volumen = ["m3", "l", "ml", "cm3", "gal"];

  get unidadesActuales() {
    switch (this.conversion) {
      case "longitud":
        return this.longitud;
      case "masa":
        return this.masa;
      case "temperatura":
        return this.temperatura;
      case "volumen":
        return this.volumen;
      default:
        return [];
    }
  }

  convertir(){
    try{
      const inputUnit = unit(this.valor, this.de);
      this.resultado = inputUnit.toNumber(this.a);
    } catch (error) {
      console.log(error);
    }
  }
}
*/




import { Component } from '@angular/core';
import { IonItemSliding } from '@ionic/angular';
import { LocalNotifications } from '@capacitor/local-notifications';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  habitos = [
    { id: 1, nombre: 'Comprar leche', frecuencia: 'Diario', horario: '12:00', mostrarEstado: 'En curso', estado: false, editando: false},
    { id: 2, nombre: 'Salir a pasear', frecuencia: 'Diario', horario: '1:00', mostrarEstado: 'En curso', estado: false, editando: false},
    { id: 3, nombre: 'Limpiar la casa', frecuencia: 'Diario', horario: '5:45', mostrarEstado: 'En curso', estado: false, editando: false},
    { id: 4, nombre: 'Leer', frecuencia: 'Diario', horario: '22:10', mostrarEstado: 'En curso', estado: false, editando: false},
    { id: 5, nombre: 'ejemplo', frecuencia: 'Diario', horario: '15:17', mostrarEstado: 'En curso', estado: false, editando: false}
  ];

  numHabitos: number = 5;
  modificacionActual: number = -1;
  nuevoHabito: string = '';
  nuevaFrecuencia: string = '';
  nuevoHorario: string = '';
  porcentaje: number = 0;
  frecuenciaPorcentaje: string = '';
  actNombre: string = '';
  actFrecuencia: string = '';
  actHorario: string = '';

  nombre: string = '';
  correo: string = '';
  pais: string = '';
  estado: string = '';
  direccion: string = '';
  telefono: string = '';
  genero: string = '';
  fechaNacimiento: string = '';
  estadoCivil: string = '';

  nombreError: string = '';
  correoError: string = '';
  paisError: string = '';
  estadoError: string = '';
  direccionError: string = '';
  telefonoError: string = '';

  constructor(){}

  validarNombre() {
    this.nombreError = this.nombre ? '' : 'El nombre es requerido.';
  }

  validarCorreo() {
    const regex = /^\S+@\S+\.\S+$/;
    this.correoError = this.correo && regex.test(this.correo) ? '' : 'El correo electrónico es inválido.';
  }

  validarPais() {
    this.paisError = this.pais ? '' : 'El país es requerido.';
  }

  validarEstado() {
    this.estadoError = this.estado ? '' : 'El estado es requerido.';
  }

  validarDireccion() {
    this.direccionError = this.direccion ? '' : 'La dirección es requerida.';
  }

  validarTelefono() {
    const regex = /^[0-9]+$/;
    this.telefonoError = this.telefono && regex.test(this.telefono) && this.telefono.length === 10
      ? ''
      : 'El teléfono debe contener 10 dígitos y solo números.';
  }

  validar() {
    this.validarNombre();
    this.validarCorreo();
    this.validarPais();
    this.validarEstado();
    this.validarDireccion();
    this.validarTelefono();

    if (!this.nombreError && !this.correoError && !this.paisError && !this.estadoError && !this.direccionError && !this.telefonoError) {
      alert('Registro exitoso');
    }
  }

  calcularPorcentaje()
  {
    if(this.frecuenciaPorcentaje == '')
    {
      this.porcentaje = 0;
      return;
    }
    let habitosFiltrados = this.habitos.filter(item => item.frecuencia == this.frecuenciaPorcentaje);
    let contador = 0;
    for(let i = 0; i < habitosFiltrados.length; i++)
    {
      if(habitosFiltrados[i].estado == true)
      {
        contador++;
      }
    }

    this.porcentaje = contador / habitosFiltrados.length * 100;
  }

  agregarHabito()
  {
    if(this.nuevoHabito.trim().length > 0 && this.nuevaFrecuencia && this.nuevoHorario)
    {
      const nuevoHabito = {
        id: ++this.numHabitos,
        nombre: this.nuevoHabito,
        frecuencia: this.nuevaFrecuencia,
        horario: this.nuevoHorario,
        mostrarEstado: 'En curso',
        estado: false,
        editando: false
      };

      this.habitos.push(nuevoHabito);

      this.programarRecordatorio(nuevoHabito);

      this.nuevoHabito = '';
      this.nuevaFrecuencia = '';
      this.nuevoHorario = '';
    }
    if(this.nuevoHabito.trim().length == 0)
    {
      this.nuevoHabito = '';
    }
    this.calcularPorcentaje();
  }

  borrarHabito(habito: {id: number, nombre: String, frecuencia: String, horario: String, mostrarEstado: String, estado: boolean, editando: boolean})
  {
    this.cancelarRecordatorio(habito);
    this.habitos = this.habitos.filter(item => item != habito);
    this.calcularPorcentaje();
  }

  marcarHabito(habito: {id: number, nombre: String, frecuencia: String, horario: String, mostrarEstado: String, estado: boolean, editando: boolean})
  {
    habito.estado = !habito.estado;
    if(habito.estado)
    {
      habito.mostrarEstado = 'Completado';
    }
    else
    {
      habito.mostrarEstado = 'En curso';
    }
    this.calcularPorcentaje();
  }

  modificarHabito(habito: {id: number, nombre: String, frecuencia: String, horario: String, mostrarEstado: String, estado: boolean, editando: boolean}, slide: IonItemSliding)
  {
    if(this.modificacionActual != -1)
    {
      this.cancelarCambios(this.habitos[this.modificacionActual]);
    }
    habito.editando = true;
    this.modificacionActual = this.habitos.findIndex(item => item == habito);
    slide.close();
  }
  guardarCambios(habito: {id: number, nombre: String, frecuencia: String, horario: String, mostrarEstado: String, estado: boolean, editando: boolean}) {
    this.cancelarRecordatorio(habito);
    habito.editando = false;
    habito.nombre = this.actNombre;
    habito.frecuencia = this.actFrecuencia;
    habito.horario = this.actHorario;

    this.programarRecordatorio(habito);
    this.actNombre = '';
    this.actFrecuencia = '';
    this.actHorario = '';
    this.modificacionActual = -1;
    this.calcularPorcentaje();
  }
  cancelarCambios(habito: {id: number, nombre: String, frecuencia: String, horario: String, mostrarEstado: String, estado: boolean, editando: boolean}) {
    this.cancelarRecordatorio(habito);
    habito.editando = false;
    this.actNombre = '';
    this.actFrecuencia = '';
    this.actHorario = '';
    this.modificacionActual = -1;
  }

  async pedirPermisosNotificacion() {
    const permission = await LocalNotifications.requestPermissions();
    if (permission.display === 'granted') {
      console.log('Permiso de notificación otorgado');
    } else {
      console.log('Permiso de notificación denegado');
    }
  }

  ngOnInit() {
    this.pedirPermisosNotificacion();

    this.habitos.forEach(habito => {
      this.programarRecordatorio(habito);
    });
  }

  async programarRecordatorio(habito: any) {
    const horario = habito.horario;
    const [horas, minutos] = horario.split(':').map(Number);

    const ahora = new Date();
    const fechaHabito = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate(), horas, minutos);

    fechaHabito.setMinutes(fechaHabito.getMinutes() - 5);

    if (fechaHabito > ahora) {
      await LocalNotifications.schedule({
        notifications: [
          {
            id: habito.id,
            title: 'Recordatorio de hábito',
            body: `Es casi hora de tu hábito: ${habito.nombre}`,
            schedule: { at: fechaHabito },
            sound: 'default',
            actionTypeId: '',
            extra: null
          }
        ]
      });
    }
  }

  async cancelarRecordatorio(habito: any) {
    await LocalNotifications.cancel({
      notifications: [{ id: habito.id }]
    });
  }

}
